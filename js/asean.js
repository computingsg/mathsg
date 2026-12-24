// Pointing at a country on the map shows its boat beside the map (wide screens only).
const peek = document.getElementById('peek'), pic = peek.querySelector('img'), cap = peek.querySelector('figcaption a');
const show = k => {
  const card = document.getElementById(k);
  pic.src = card.querySelector('.pic img').src;
  cap.textContent = card.querySelector('h3').textContent;
  cap.href = `#${k}`;
  peek.hidden = false;
};
for (const a of document.querySelectorAll('.map a')) {
  for (const ev of ['pointerenter', 'focus']) a.addEventListener(ev, () => show(a.dataset.k));
}
if (matchMedia('(min-width: 900px)').matches) show('vn');
