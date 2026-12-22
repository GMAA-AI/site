const select = selector => document.querySelector(selector)
const menu = select('.menu')
menu.onclick = () => menu.setAttribute('aria-expanded',select('header nav').classList.toggle('open'))
const tabs = select('.tabs')
if (tabs) {
  const filters = [...tabs.querySelectorAll('button')]
  const entries = [...document.querySelectorAll('.list details')]
  function show(group, target) {
    filters.forEach((button, i) => button.setAttribute('aria-pressed',i === group))
    entries.forEach(entry => {
      entry.hidden = group !== 0 && entry.dataset.group !== ['','work','industry'][group]
      entry.open = false
    })
    const selected = target || entries.find(entry => !entry.hidden)
    selected.open = true
    if (target) target.scrollIntoView({block:'start'})
  }
  function reveal() {
    const anchor = document.getElementById(location.hash.slice(1))
    if (anchor === filters[1] || anchor === filters[2]) {
      show(filters.indexOf(anchor))
      tabs.scrollIntoView({block:'start'})
      return
    }
    const entry = anchor?.closest('details[name="examples"]')
    if (entry) show(0,entry)
  }
  tabs.hidden = false
  filters.forEach((button,i) => button.onclick = () => show(i))
  window.addEventListener('hashchange',reveal)
  reveal()
} else {
  if (new URLSearchParams(location.search).get('view') === 'cases') location.replace('/applications.html')
  function revealClaim() {
    if (location.hash === '#claimed') select('#claimed').open = true
  }
  window.addEventListener('hashchange',revealClaim)
  revealClaim()
  const next = select('#another')
  let index = stories.length - 1
  next.hidden = false
  next.onclick = () => {
    index = (index + 1) % stories.length
    select('#story').innerHTML = stories[index]
    select('#story').scrollIntoView({block:'nearest'})
  }
}
