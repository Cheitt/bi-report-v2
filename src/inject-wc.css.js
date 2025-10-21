export function injectWcCssIfNeeded(rootEl) {
  const scripts = document.getElementsByTagName('script')
  const isWebComponent = Array.from(scripts).some(
    s => s.src && /bi-report-v2-wc\.js(\?.*)?$/.test(s.src)
  )

  if (!isWebComponent || rootEl.querySelector('style[data-bi-report-v2]')) return

  const me = Array.from(scripts).find(s => s.src && /bi-report-v2-wc\.js(\?.*)?$/.test(s.src))
  const base = me ? me.src.replace(/[^/]+$/, '') : ''
  const style = document.createElement('style')
  style.setAttribute('data-bi-report-v2', '')
  style.textContent = `@import url("${base}bi-report-v2.css");`
  rootEl.insertBefore(style, rootEl.firstChild)
}
