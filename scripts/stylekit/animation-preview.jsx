import { createRoot } from 'react-dom/client'
import { previews } from './template-animation-map'

const params = new URLSearchParams(location.search)
const id = params.get('id')
const Preview = Object.hasOwn(previews, id) ? previews[id] : null
document.documentElement.dataset.theme = params.get('theme') === 'dark' ? 'dark' : 'light'
createRoot(document.getElementById('animation')).render(Preview ? <Preview /> : <p>未找到此动效。</p>)
