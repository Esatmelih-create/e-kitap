const sayfalar = document.querySelectorAll('.page');
const sonSayfa = sayfalar.length - 2;
sayfalar.forEach((sayfa, i) => {
  if (i > 0 && i <= sonSayfa) {
    sayfa.insertAdjacentHTML('beforeend', '<div class="numara">' + i + '</div>');
  }
});
const kitap = new St.PageFlip(document.getElementById('kitap'), {
  width: 400, height: 566, size: 'stretch',
  minWidth: 315, maxWidth: 500,
  minHeight: 446, maxHeight: 707,
  showCover: true, flippingTime: 1200
});
kitap.loadFromHTML(sayfalar);
const ses = new Audio('sayfa.mp3');
kitap.on('flip', () => { ses.currentTime = 0; ses.play(); });
const kutu = document.getElementById('no');
const uyari = document.getElementById('uyari');
function git() {
  const n = Number(kutu.value);
  if (Number.isInteger(n) && n >= 1 && n <= sonSayfa) {
    uyari.textContent = '';
    kutu.blur();
    kitap.flip(n);
  } else {
    uyari.textContent = '1 ile ' + sonSayfa + ' arası yaz';
  }
}
document.getElementById('ac').onclick = () => {
  if (kutu.hidden) { kutu.hidden = false; kutu.focus(); }
  else git();
};
document.getElementById('arama').onsubmit = (e) => { e.preventDefault(); git(); };
