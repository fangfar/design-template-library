import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { DEMO_IMAGES, SHADER_CATALOG, SHADER_CATEGORIES, PARAM_RANGES, getInitialParams, getVisibleParamKeys } from './upstream/components/shaders/shader-catalog.ts'
import wabi from './images/wabi-sabi.jpg'
import scandinavian from './images/scandinavian.jpg'

const images = { '/styles/wabi-sabi.jpg': wabi, '/styles/scandinavian.jpg': scandinavian }
const demoImages = DEMO_IMAGES.filter(({ url }) => Object.hasOwn(images, url))

function Copy({ text, copyButton, children }) {
  const host = useRef(null)
  const latestText = useRef(text)
  latestText.current = text
  useEffect(() => {
    host.current.replaceChildren(copyButton(children, () => latestText.current))
  }, [children, copyButton])
  return <span ref={host} />
}

function ColorInput({ value, label, change }) {
  const digits = value.match(/^#([a-f\d]{6})([a-f\d]{2})?$/i)
  if (!digits) return <input type="text" aria-label={label} defaultValue={value} key={value} onBlur={event => {
    if (CSS.supports('color', event.target.value)) change(event.target.value)
    else event.target.value = value
  }} />
  return <input type="color" aria-label={label} value={`#${digits[1]}`} onChange={event => change(event.target.value + (digits[2] || ''))} />
}

function Parameter({ name, value, options, change }) {
  if (Array.isArray(value)) return <fieldset className="shader-swatches"><legend>{name}</legend>
    {value.map((color, index) => <ColorInput key={index} value={color} label={`${name} ${index + 1}`} change={next => change(value.map((item, i) => i === index ? next : item))} />)}
    {value.length < 8 && <button type="button" onClick={() => change([...value, '#ffffff'])}>添加颜色</button>}
    {value.length > 2 && <button type="button" onClick={() => change(value.slice(0, -1))}>删除末色</button>}
  </fieldset>
  if (options) return <label>{name}<select value={value} onChange={event => change(event.target.value)}>
    {Object.keys(options).map(option => <option key={option}>{option}</option>)}
  </select></label>
  if (typeof value === 'boolean') return <label>{name}<input type="checkbox" checked={value} onChange={event => change(event.target.checked)} /></label>
  if (typeof value === 'number') {
    const [min, max, step] = PARAM_RANGES[name] || [0, value > 1 ? Math.ceil(value * 2) : 1, Number.isInteger(value) ? 1 : 0.01]
    return <label><span>{name}<output>{value}</output></span>
      <input type="range" aria-label={name} min={Math.min(min, value)} max={Math.max(max, value)} step={step} value={value} onChange={event => change(Number(event.target.value))} />
    </label>
  }
  return typeof value === 'string' ? <label>{name}<ColorInput value={value} label={name} change={change} /></label> : null
}

function ShaderLab({ copyButton, initialId }) {
  const [category, setCategory] = useState('all')
  const [entry, setEntry] = useState(() => SHADER_CATALOG.find(item => item.id === initialId) || SHADER_CATALOG[0])
  const [preset, setPreset] = useState(0)
  const [params, setParams] = useState(() => getInitialParams(entry))
  const [nearby, setNearby] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [webgl, setWebgl] = useState(false)
  const preview = useRef(null)
  useEffect(() => {
    const probe = document.createElement('canvas').getContext('webgl2')
    setWebgl(Boolean(probe))
    probe?.getExtension('WEBGL_lose_context')?.loseContext()
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(motion.matches)
    sync()
    motion.addEventListener('change', sync)
    const observer = new IntersectionObserver(([current]) => setNearby(current.isIntersecting))
    observer.observe(preview.current)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', sync)
    }
  }, [])

  const shown = SHADER_CATALOG.filter(shader => category === 'all' || shader.category === category)
  const keys = getVisibleParamKeys(entry)
  const props = keys.filter(key => params[key] !== undefined).map(key => `      ${key}={${JSON.stringify(params[key])}}`)
  if (entry.defaultImage) props.push('      image="/your-image.jpg"')
  const snippet = `import { ${entry.nameEn} } from '@paper-design/shaders-react'\n\nexport function Background() {\n  return (\n    <${entry.nameEn}\n${props.join('\n')}\n      style={{ width: '100%', height: '100%' }}\n    />\n  )\n}`
  const Shader = entry.Component

  function choose(shader) {
    setEntry(shader)
    setPreset(0)
    setParams(getInitialParams(shader))
  }
  function choosePreset(index) {
    setPreset(index)
    setParams({ ...entry.presets[index].params, ...(entry.defaultImage ? { image: params.image } : {}) })
  }
  function change(key, value) {
    setParams(previous => ({ ...previous, [key]: value }))
  }

  return <>
    <p className="shader-help">{SHADER_CATALOG.length} 种 WebGL2 着色器。选择效果与预设，调好参数后复制 React 代码。</p>
    <div className="shader-tools">
      <label>分类<select value={category} onChange={event => {
        const next = event.target.value
        setCategory(next)
        if (next !== 'all' && entry.category !== next) choose(SHADER_CATALOG.find(shader => shader.category === next))
      }}><option value="all">全部</option>{SHADER_CATEGORIES.map(item => <option key={item.id} value={item.id}>{item.nameZh}</option>)}</select></label>
      <label>着色器<select value={entry.id} onChange={event => choose(shown.find(shader => shader.id === event.target.value))}>
        {shown.map(shader => <option key={shader.id} value={shader.id}>{shader.nameZh} · {shader.nameEn}</option>)}
      </select></label>
      <label>预设<select value={preset} onChange={event => choosePreset(Number(event.target.value))}>
        {entry.presets.map((item, index) => <option key={index} value={index}>{item.name}</option>)}
      </select></label>
      {entry.defaultImage && <label>源图像<select value={params.image} onChange={event => change('image', event.target.value)}>
        {demoImages.map(item => <option key={item.url} value={item.url}>{item.nameZh}</option>)}
      </select></label>}
    </div>
    <div className="shader-panel">
      <div className="shader-stage" ref={preview} aria-label={`${entry.nameZh}预览`}>
        {webgl ? <Shader key={entry.id} {...params} {...(entry.defaultImage ? { image: images[params.image] } : {})}
          {...(!nearby || reduced ? { speed: 0 } : {})} maxPixelCount={1_000_000} style={{ width: '100%', height: '100%' }} />
          : <p>此浏览器无法启用 WebGL2。仍可调参并复制代码。</p>}
      </div>
      <div className="shader-sidebar">
        <h3>{entry.nameZh}</h3><p>{entry.descZh}</p>
        <div className="shader-parameters" aria-label="参数调节">
          {keys.map(key => <Parameter key={key} name={key} value={params[key]} options={entry.enums?.[key]} change={value => change(key, value)} />)}
        </div>
        <button type="button" onClick={() => choose(entry)}>重置参数</button>
      </div>
    </div>
    <div className="shader-help">
      <Copy copyButton={copyButton} text="npm install @paper-design/shaders-react@0.0.80">复制安装命令</Copy>{' '}
      <Copy copyButton={copyButton} text={snippet}>复制 React 代码</Copy>
      <pre className="shader-code" tabIndex={0}><code>{snippet}</code></pre>
    </div>
  </>
}

window.renderStyleKitShaders = (target, copyButton, initialId) => {
  const root = createRoot(target)
  root.render(<ShaderLab copyButton={copyButton} initialId={initialId} />)
  return () => root.unmount()
}
