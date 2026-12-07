import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { setGlassTempo } from '../src/components/liquid-glass/engine'
import { CATALOG, LATEST, PAGES } from '../src/docs/content'
import { DEMOS } from '../src/docs/demos'
import { installCommand, REPO_URL, SITE_ORIGIN } from '../src/site/i18n'
import '../src/styles.css'

const BLOCKS = {
  button: ['按钮', '按下时，玻璃随指针膨胀。可比较透明、着色、遮罩和链接状态。'],
  'action-button': ['异步操作按钮', '按下后，浮在一侧的箭头融入按钮。等待任务完成，观察加载与成功反馈。'],
  tabs: ['分段选项', '切换选项时，选中玻璃在各段之间滑动。'],
  badge: ['徽标', '短标签从玻璃中流过。可比较着色、调色板和工具栏上的用法。'],
  'slide-to-confirm': ['滑动确认', '拖至末端执行操作，提前松开时滑块会回弹。'],
  card: ['玻璃卡片', '雾面承载内容，卡片边缘折射经过的底图。'],
  slider: ['范围滑杆', '拖住滑块时，它展开成更宽的透镜，可观察轨道在边缘的变形。'],
  switch: ['开关', '拨动时，滑块膨胀成透镜并穿过轨道。'],
  checkbox: ['复选框', '透明玻璃始终覆在方框和勾选符号上。'],
  select: ['下拉选择', '打开时，选项列表从触发器拉伸出来。'],
  'button-group': ['按钮组', '多个相关动作共用一块玻璃，组内可以用方向键移动焦点。'],
  'dropdown-menu': ['下拉动作菜单', '一组动作从按钮或按钮组上展开。'],
  popover: ['气泡面板', '按钮在原位展开成小面板，可放简短信息和相关操作。'],
  menu: ['多级菜单', '支持子菜单、复选选项、单选项、分组和快捷键。'],
  search: ['分层搜索', '空输入框显示搜索层，输入后展开结果，还能切换搜索范围。'],
  input: ['输入框', '输入后可以清空文字，校验失败时会显示提示。'],
  dialog: ['对话框', '浮起的玻璃面板接管焦点，可试用表单、提醒和多层对话框。'],
  accordion: ['手风琴', '展开的胶囊或瓷砖长成内容卡片，周围项目随之让位。'],
  toast: ['通知', '通知会堆叠，点击可展开，再试试关闭、清空或滑动移除。'],
  sweep: ['波纹转场', '操作完成后，彩色波纹扫过整个预览。可以切换方向来比较。'],
}

const GUIDES = ['项目简介', '安装', '整页搭建', 'AI 与技能']
const THEME_KEY = 'ui-style-tone'

function rememberedTone() {
  try { return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light' }
  catch { return 'light' }
}

function Inline({ text }) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^\s)]+\))/g).map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`')) return <code key={index}>{part.slice(1, -1)}</code>
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/)
    return link ? <a key={index} href={link[2]}>{link[1]}</a> : part
  })
}

function Code({ text, source = false }) {
  const [status, setStatus] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('已复制')
    } catch {
      setStatus('请手动复制')
    }
  }
  return <div>
    <div className="glass-copy"><button type="button" onClick={copy}>复制{source ? '源码' : '代码'}</button><span role="status">{status}</span></div>
    {status === '请手动复制' && <textarea className="glass-copy-fallback" aria-label="手动复制代码" value={text} readOnly rows={5} autoFocus onFocus={event => event.target.select()} />}
    <pre className={`glass-code${source ? ' glass-source-code' : ''}`} tabIndex={source ? 0 : undefined}><code>{text}</code></pre>
  </div>
}

function Blocks({ blocks }) {
  const paragraph = text => <Inline text={text.en} />
  const list = items => <ul>{items.map((item, index) => <li key={index}>{paragraph(item)}</li>)}</ul>
  return <div className="glass-docs" lang="en">{blocks.map((block, index) => {
    switch (block.type) {
      case 'p': return <p key={index}>{paragraph(block.text)}</p>
      case 'h': return <h4 key={index}>{paragraph(block.text)}</h4>
      case 'list': return <div key={index}>{list(block.items)}</div>
      case 'note': return <blockquote key={index}>{paragraph(block.text)}</blockquote>
      case 'code': return <Code key={index} text={block.code} />
      case 'install': return <Code key={index} text={installCommand(block.item)} />
      case 'when': return <div key={index}><h4>适合</h4>{list(block.use)}<h4>慎用</h4>{list(block.avoid)}</div>
      case 'props': return <div className="glass-table" key={index}><table>
        <thead><tr><th scope="col">参数</th><th scope="col">类型</th><th scope="col">默认值</th><th scope="col">说明</th></tr></thead>
        <tbody>{block.rows.map(row => <tr key={row.name}>
          <th scope="row"><code>{row.name}</code></th><td><code>{row.type}</code></td><td><code>{row.default || '—'}</code></td><td>{paragraph(row.description)}</td>
        </tr>)}</tbody>
      </table></div>
      default: return null
    }
  })}</div>
}

function Samples({ page, size, setSize, tone }) {
  const [demo, setDemo] = useState(page.hero)
  const [quick, setQuick] = useState(false)
  const frame = useRef(null)
  const variants = page.blocks.filter(block => block.type === 'demo')

  function syncFrame() {
    // The preview accepts only these display preferences from its parent, including under file://.
    frame.current?.contentWindow.postMessage({ type: 'liquid-glass-display', tone, quick }, location.protocol === 'file:' ? '*' : location.origin)
  }
  useEffect(syncFrame, [tone, quick])

  return <>
    <div className="glass-tools">
      <label htmlFor="glass-example"><span>示例</span>
        <select id="glass-example" value={demo} onChange={event => setDemo(event.target.value)}>
          <option value={page.hero}>基础示例</option>
          {variants.map(variant => <option value={variant.id} key={variant.id}>{variant.title?.en || variant.id}</option>)}
        </select>
      </label>
      <div className="choices" role="group" aria-label="预览宽度">
        <button type="button" aria-pressed={size === 'desktop'} onClick={() => setSize('desktop')}>桌面</button>
        <button type="button" aria-pressed={size === 'mobile'} onClick={() => setSize('mobile')}>手机</button>
        {page.tempo && <button type="button" aria-pressed={quick} onClick={() => setQuick(!quick)}>快速动效</button>}
      </div>
    </div>
    <div className="glass-stage" data-size={size}>
      <iframe ref={frame} onLoad={event => {
        syncFrame()
        window.revealLibraryView(event.currentTarget)
      }} title={`${BLOCKS[page.slug][0]}交互预览`} src={`preview.html?demo=${demo}`} />
    </div>
    <details className="glass-fold">
      <summary>当前示例源码 <code>{demo}.tsx</code></summary>
      <Code key={demo} text={DEMOS[demo].source} source />
    </details>
    <details className="glass-fold">
      <summary>安装、用法与参数</summary>
      <Blocks blocks={page.blocks} />
      <ul className="glass-links"><li><a href={`${SITE_ORIGIN}/docs/${page.slug}`}>官方组件文档</a></li><li><a href={`${REPO_URL}/blob/${__LIQUID_GLASS_COMMIT__}/src/docs/demos/${demo}.tsx`}>GitHub 示例文件</a></li></ul>
    </details>
  </>
}

function Resources() {
  return <section id="glass-guides" className="glass-paper glass-resources" aria-labelledby="guides-title">
    <h2 id="guides-title">复用指南与资料</h2>
    <p>项目需要 React 19 和 Tailwind CSS v4。使用有纹理的背景更容易看见透明玻璃的折射。在同一排控件上统一高度，独立控件之间留出至少 8 px。</p>
    <ul className="glass-links">
      <li><a href="upstream.zip" download>下载原项目资料包</a></li>
      <li><a href={`${SITE_ORIGIN}/changelog`}>官方更新日志</a></li>
      <li><a href={`${SITE_ORIGIN}/tr/docs`}>土耳其语文档</a></li>
      <li><a href={`${SITE_ORIGIN}/llms.txt`}>llms.txt</a></li>
      <li><a href={`${SITE_ORIGIN}/r/registry.json`}>shadcn 注册表</a></li>
    </ul>
    {PAGES.filter(page => page.group === 'start').map((page, index) => <details className="glass-fold" key={page.slug}>
      <summary>{GUIDES[index]}</summary><Blocks blocks={page.blocks} />
    </details>)}
    <details className="glass-fold">
      <summary>相关设计与开发资料</summary>
      <ul className="glass-links">
        <li><a href="https://developer.apple.com/design/human-interface-guidelines/materials">Apple 材质指南</a></li>
        <li><a href="https://developer.apple.com/videos/play/wwdc2025/219/">Apple 设计讲解</a></li>
        <li><a href="https://ui-sdk.dev/docs/react/installation">UI SDK 控件行为</a></li>
        <li><a href="https://ui.shadcn.com/docs/registry">shadcn Registry 文档</a></li>
      </ul>
    </details>
  </section>
}

function Reference() {
  const pageFromHash = () => CATALOG.find(page => `#${page.slug}` === location.hash) || CATALOG.find(page => page.slug === 'card')
  const [page, setPage] = useState(pageFromHash)
  const [tone, setTone] = useState(rememberedTone)
  const [size, setSize] = useState(() => matchMedia('(max-width: 740px)').matches ? 'mobile' : 'desktop')

  useEffect(() => {
    function route() {
      if (location.hash !== '#glass-guides') setPage(pageFromHash())
    }
    window.addEventListener('hashchange', route)
    return () => window.removeEventListener('hashchange', route)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.tone = tone
    try { localStorage.setItem(THEME_KEY, tone) } catch {}
  }, [tone])

  const [label, description] = BLOCKS[page.slug]
  const activeLink = item => item.slug === page.slug ? 'true' : undefined
  return <>
    <header className="top library-top"><div className="wrap top-inner">
      <a className="brand" href="../index.html"><span aria-hidden="true">Aa</span> UI 风格模板库</a>
      <nav aria-label="全站">
        <a href="../index.html#library/style">风格库</a>
        <a href="../index.html#library/template">模板</a>
        <a href="../index.html#library/animation">动效</a>
        <a href="index.html" aria-current="page">Liquid Glass</a>
        <a href="../resources/index.html">资源库</a>
        <a href="../index.html#catalog">我的样站</a>
      </nav>
      <button className="theme-switch" type="button" aria-pressed={tone === 'dark'} onClick={() => setTone(tone === 'dark' ? 'light' : 'dark')}>深色</button>
    </div></header>
    <main className="wrap glass-page">
      <div className="glass-hero"><h1>Liquid Glass</h1><p>试用 {CATALOG.length} 项玻璃组件与动效。观察折射、回弹和状态变化，展开示例源码即可复用。</p><a className="back" href="#glass-guides">复用指南与资料 ↓</a></div>
      <div className="glass-picker-mobile">
        <label htmlFor="glass-component"><span>选择组件</span><select id="glass-component" value={page.slug} onChange={event => { location.hash = event.target.value }}>
          {CATALOG.map(item => <option key={item.slug} value={item.slug}>{BLOCKS[item.slug][0]} · {item.name}</option>)}
        </select></label>
      </div>
      <div className="glass-workspace">
        <aside className="glass-index"><h2>组件与动效</h2><nav aria-label="组件与动效">
          {CATALOG.map(item => <a key={item.slug} href={`#${item.slug}`} aria-current={activeLink(item)}>{BLOCKS[item.slug][0]}</a>)}
        </nav></aside>
        <article className="glass-paper" aria-labelledby="component-title">
          <h2 className="glass-heading" id="component-title">{label} <span lang="en">{page.name}</span></h2>
          <p className="glass-lead">{description}</p>
          <Samples key={page.slug} page={page} size={size} setSize={setSize} tone={tone} />
        </article>
      </div>
      <Resources />
      <p className="glass-credit">源自 Bilal Abdullah Gürşen 的 <a href={REPO_URL}>Liquid Glass UI</a> · v{LATEST.version} · <a href="LICENSE.txt">MIT 许可</a> · <a href="assets/third-party.md">依赖许可</a></p>
    </main>
  </>
}

const preview = document.getElementById('preview')
if (preview) {
  const id = new URLSearchParams(location.search).get('demo')
  const Demo = Object.hasOwn(DEMOS, id) ? DEMOS[id].Component : null
  window.addEventListener('message', event => {
    if (event.source !== window.parent || event.data?.type !== 'liquid-glass-display') return
    document.documentElement.dataset.theme = event.data.tone === 'dark' ? 'dark' : 'light'
    setGlassTempo(event.data.quick === true ? 'quick' : 'default')
  })
  createRoot(preview).render(<main data-demo={id} className="relative flex min-h-dvh items-center justify-center overflow-clip bg-stage p-2 sm:p-8 has-[>[data-bleed]]:px-0!">
    {Demo ? <Demo /> : <p>Choose an example from the component library.</p>}
  </main>)
} else {
  createRoot(document.getElementById('reference')).render(<Reference />)
}
