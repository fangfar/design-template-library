import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { listPublicAssets, getPublicAsset } from './packages/core/src/assets/registry'
import { stylesMeta } from './lib/styles/meta'
import { getStyleTokens } from './lib/styles/tokens-registry'
import { STYLE_SCENARIOS, getScenarioLabel, getStyleScenarios } from './lib/styles/scenarios'
import { STYLE_COLLECTIONS } from './lib/styles/collections'

const output = process.argv[2]
const dataDir = join(output, 'data')
mkdirSync(dataDir, { recursive: true })
const rows = listPublicAssets({ limit: 100 })
const publicAssets = [...rows.assets]
for (let offset = publicAssets.length; offset < rows.total; offset += 100) {
  publicAssets.push(...listPublicAssets({ limit: 100, offset }).assets)
}

const metaBySlug = new Map(stylesMeta.map(style => [style.slug, style]))
const sections: Record<string, Record<string, unknown>> = {}
const animationImports: string[] = []
const animationEntries: string[] = []
const summaries = publicAssets.map(asset => {
  const { id, kind } = asset
  const detail = getPublicAsset(kind, id)!
  const data = detail.data as any
  const meta = metaBySlug.get(id)
  const style = kind === 'style' ? data.style : null
  const name = data?.pattern?.nameZh || asset.nameZh || asset.name
  const description = style?.description || data?.descriptionZh || data?.description?.zh || asset.description
  const stylesCover = style?.cover || `/styles/${id}.svg`
  const cover = kind === 'style' ? stylesCover : kind === 'template' ? `/templates/covers/${id}.webp` : null
  const coverFile = cover && cover.startsWith('/') ? `public${cover}` : ''
  const target = cover && join(output, 'covers', cover)
  if (coverFile && target && existsSync(coverFile)) {
    mkdirSync(dirname(target), { recursive: true })
    cpSync(coverFile, target)
  }
  const hasCover = target && existsSync(target)
  const bucket = kind === 'style' ? `style-${id[0]}` : kind
  sections[bucket] ??= {}
  sections[bucket][id] = { data, code: detail.code, codeLanguage: detail.codeLanguage, dependencies: detail.dependencies,
    ...(style ? { tokens: getStyleTokens(id) } : {}) }

  if (kind === 'animation') {
    const filename = `lib/animations/${id}/preview.tsx`
    const source = existsSync(filename) ? readFileSync(filename, 'utf8') : ''
    const component = source.match(/export\s+(?:function|const)\s+(\w+Preview)\b/)?.[1]
    if (!component) throw new Error(`Preview export missing for ${id}`)
    const binding = `preview${animationImports.length}`
    animationImports.push(`import { ${component} as ${binding} } from './${filename}'`)
    animationEntries.push(`${JSON.stringify(id)}: ${binding}`)
  }

  const colors = style?.colors || data?.colors
  return { ...asset, nameZh: name, description, cover: hasCover ? `covers${cover}` : undefined,
    file: bucket, type: style?.styleType || meta?.styleType,
    scenarios: kind === 'style' && meta ? getStyleScenarios(meta) : undefined,
    swatches: colors ? [colors.primary, colors.secondary, ...(colors.accent || [])].filter(Boolean) : undefined,
    category: style?.category || data?.category || data?.type }
})

if (summaries.length !== rows.total || new Set(summaries.map(asset => `${asset.kind}/${asset.id}`)).size !== rows.total) {
  throw new Error('The upstream catalog is incomplete or contains duplicated records.')
}
const styleOrder = new Map(stylesMeta.map((style, i) => [style.slug, i]))
summaries.sort((a, b) => {
  if (a.kind !== 'style' || b.kind !== 'style') return 0
  if (a.id === 'quantized-line-field') return -1
  if (b.id === 'quantized-line-field') return 1
  return (styleOrder.get(a.id) ?? 0) - (styleOrder.get(b.id) ?? 0)
})
const collection = { count: rows.total, counts: rows.kindCounts, assets: summaries,
  scenarios: STYLE_SCENARIOS.map(id => [id, getScenarioLabel(id, 'zh')]), collections: STYLE_COLLECTIONS }
writeFileSync(join(output, 'public-catalog.js'), `window.STYLEKIT_PUBLIC_CATALOG = ${JSON.stringify(collection)};\n`)
for (const [bucket, entries] of Object.entries(sections)) {
  writeFileSync(join(dataDir, `${bucket}.js`), `window.STYLEKIT_PUBLIC_DETAILS[${JSON.stringify(bucket)}] = ${JSON.stringify(entries)};\n`)
}
writeFileSync('template-animation-map.ts', `${animationImports.join('\n')}\nexport const previews = {${animationEntries.join(',\n')}};\n`)
console.log(`Exported ${summaries.length} records and ${animationEntries.length} animation previews.`)
