(() => {
  const picker = document.getElementById('language')
  const mail = document.querySelector('#manual a[href^="mailto:"]')
  const recipient = mail.href.split('?')[0]
  const guides = document.querySelectorAll('#manual .actions a')
  const texts = Array.from(document.querySelectorAll('[data-key]'), node =>
    [node, node instanceof HTMLMetaElement ? node.content : node.innerHTML])
  const names = {'zh-CN':'简体中文','zh-TW':'繁體中文',en:'English',ja:'日本語',ko:'한국어',ru:'Русский',fr:'Français'}
  picker.add(new Option('','auto'))
  for (const [code,name] of Object.entries(names)) picker.add(new Option(name,code))
  const browserLanguage = () => {
    const tag = (navigator.languages?.[0] || navigator.language || 'en').toLowerCase().replaceAll('_','-')
    const primary = tag.split('-')[0]
    if (primary === 'zh') return /-(hant|tw|mo|hk)\b/.test(tag) ? 'zh-TW' : 'zh-CN'
    return Object.hasOwn(names,primary) ? primary : 'en'
  }
  let choice
  try { choice = localStorage.getItem('vai.language') } catch {}
  picker.value = Object.hasOwn(names,choice) ? choice : 'auto'
  const shots = document.querySelectorAll('#connect .shot')
  const preview = document.querySelector('#connect dialog')
  const image = preview.querySelector('img')
  shots.forEach(button => button.onclick = () => {
    const shot = button.querySelector('img')
    image.src = shot.src
    image.alt = shot.alt
    preview.setAttribute('aria-label', shot.alt)
    preview.showModal()
  })
  preview.onclick = () => preview.close()
  function apply() {
    const lang = picker.value === 'auto' ? browserLanguage() : picker.value
    const strings = window.vaiLocales[lang]
    document.documentElement.lang = lang
    document.getElementById('language-code').textContent =
      ({'zh-CN':'简','zh-TW':'繁'})[lang] || lang.toUpperCase()
    picker.options[0].text = strings.auto
    picker.title = strings.language + ' · ' + names[lang]
    picker.setAttribute('aria-label',picker.title)
    for (const [node, original] of texts) {
      const text = lang === 'zh-CN' ? original : strings[node.dataset.key] ?? node.dataset.en
      if (node instanceof HTMLMetaElement) node.content = text
      else if (lang === 'zh-CN') node.innerHTML = original
      else node.textContent = text
    }
    shots.forEach((button, i) => {
      const img = button.querySelector('img')
      const device = img.dataset.device
      if (device) img.src = 'vivibot/' + device + (lang.startsWith('zh') ? '-zh' : '-en') + '.webp'
      const alt = device ? 'ViviBot · ' + (device === 'iphone' ? 'iPhone' : device === 'open' ? strings.duoOpen : strings.duoFolded) : 'VIVIBIT App · ' + strings.connectShots[i]
      button.querySelector('img').alt = alt
      button.setAttribute('aria-label', strings.enlarge + ' ' + alt)
    })
    preview.querySelector('button').setAttribute('aria-label', strings.close)
    const index = lang.startsWith('zh') ? 0 : 1
    guides.forEach((a, i) => a.classList.toggle('primary', i === index))
    mail.href = recipient + '?subject=' + encodeURIComponent(strings.subject)
    document.querySelector('#vos a[href^="mailto:"]').href = mail.href
    document.querySelector('#vos .guide-actions a').href = guides[index].href
    window.dispatchEvent(new Event('vai-language'))
  }
  picker.onchange = () => {
    try { localStorage.setItem('vai.language',picker.value) } catch {}
    apply()
  }
  window.addEventListener('languagechange', () => { if (picker.value === 'auto') apply() })
  apply()
})()
