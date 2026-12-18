(() => {
  const button = document.getElementById('language')
  const mail = document.querySelector('#manual a[href^="mailto:"]')
  const recipient = mail.href.split('?')[0]
  const guides = document.querySelectorAll('#manual .actions a')
  const texts = Array.from(document.querySelectorAll('[data-en]'), node =>
    [node, node instanceof HTMLMetaElement ? node.content : node.innerHTML])
  let choice
  try { choice = localStorage.getItem('vai.language') } catch {}
  function apply() {
    const preferred = navigator.languages?.[0] || navigator.language || 'en'
    const lang = ['en', 'zh-CN'].includes(choice) ? choice : /^zh(-|$)/i.test(preferred) ? 'zh-CN' : 'en'
    const english = lang === 'en'
    document.documentElement.lang = lang
    for (const [node, original] of texts) {
      const text = english ? node.dataset.en : original
      if (node instanceof HTMLMetaElement) node.content = text
      else if (english) node.textContent = text
      else node.innerHTML = original
    }
    button.textContent = english ? '中文' : 'EN'
    button.lang = english ? 'zh-CN' : 'en'
    button.setAttribute('aria-label', english ? '切换至中文' : 'Switch to English')
    guides.forEach((a, i) => a.classList.toggle('primary', i === Number(english)))
    const subject = english ? 'VAI user guide password request' : '咨询 VAI 应用使用手册访问密码'
    mail.href = recipient + '?subject=' + encodeURIComponent(subject)
    document.querySelector('#vos a[href^="mailto:"]').href = mail.href
    document.querySelector('#vos .guide-actions a').href = guides[Number(english)].href
    window.dispatchEvent(new Event('vai-language'))
  }
  button.onclick = () => {
    choice = document.documentElement.lang === 'en' ? 'zh-CN' : 'en'
    try { localStorage.setItem('vai.language', choice) } catch {}
    apply()
  }
  window.addEventListener('languagechange', () => { if (!choice) apply() })
  apply()
})()
