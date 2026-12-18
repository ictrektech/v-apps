(() => {
  const button = document.getElementById('language')
  const mail = document.querySelector('#manual a[href^="mailto:"]')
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
    mail.href = 'mailto:' + mail.textContent + '?subject=' + encodeURIComponent(subject)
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
