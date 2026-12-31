const qr = {
1:[[8.1,61.6,17.4,12.3,"https://asyep360.com/obruk-han/index.html"]],
2:[[56.5,38.7,15.2,10.8,"https://cdn.mekan360.com/sanaltur/turkey/aksaray/guzelyurt/guzelyurt_aksaray_ihlara_vadisi/guzelyurt_aksaray_ihlara_vadisi.html"]],
3:[[49.3,4.0,12.7,8.9,"https://kulturenvanteri.com/asset/gudul-kalesi"]],
4:[[23.0,75.3,11.3,7.9,"https://www.360tr.com/tr/golbasi-parki/mogan-bahcesi"]],
5:[[55.0,2.8,12.7,8.9,"https://www.tripadvisor.com.tr/Attraction_Review-g3440875-d10767401-Reviews-Bayramoren_Koprusu-Cankiri_Cankiri_Province.html"]],
6:[[77.0,8.8,13.4,9.4,"https://com.com.tr/cankiri/ilgaz/kale/kale-kiri"]],
8:[[54.2,39.4,10.2,7.2,"https://www.kulturportali.gov.tr/turkiye/eskisehir/gezilecekyer/yunus-emre-kulliyesi-ve-turbesi"]],
9:[[6.7,39.7,10.5,7.3,"http://www.eskiturkiye.net/2186/ermenek-emir-musa-medresesi-karaman"]],
10:[[23.5,51.7,12.7,9.0,"https://www.kulturportali.gov.tr/turkiye/karaman/gezilecekyer/tol-medrese"]],
11:[[29.4,23.4,16.2,11.5,"https://www.360tr.com/tr/cumhuriyet-meydani-gunduz/ataturk-heykeli"]],
13:[[72.2,87.5,14.1,10.0,"https://yandex.com.tr/maps/115995/celebi/category/mosque/184106298/"]],
14:[[72.5,60.4,15.2,10.8,"https://www.turkiyenintarihieserleri.com/?oku=642"]],
15:[[54.0,68.5,10.2,7.3,"https://www.tripadvisor.com.tr/Attraction_Review-g3440875-d19467488-Reviews-Civitcioglu_Medresesi-Cankiri_Cankiri_Province.html"]],
16:[[61.3,73.6,10.3,7.2,"https://www.tripadvisor.com.tr/Attraction_Review-g2217196-d7006898-Reviews-Mucur_Yer_AltI_Sehri-Mucur_Kirsehir_Province_Cappadocia.html"]],
18:[[37.8,27.6,14.3,10.2,"https://360studyo.com/tour/216"],[78.1,74.0,11.8,8.3,"https://www.360tr.com/tr/mevlana-muzesi/giris"],[65.8,16.2,11.7,8.2,"https://www.meram.bel.tr/meram360/meram-baglari/html/index.html"]],
20:[[38.1,78.5,22.8,16.0,"https://www.360tr.com/tr/derinkuyu-yeralti-sehri/giris"]],
21:[[31.2,50.4,11,7.8,"https://www.kulturportali.gov.tr/turkiye/nigde/gezilecekyer/tyana-oren-yeri-ve-su-kemerleri"]],
22:[[38.9,69.3,14.7,10.4,"https://nigde.diyanet.gov.tr/camardi/sayfalar/contentdetail.aspx?MenuCategory=Kurumsal&ContentId=254"]],
24:[[51.5,57.2,12.6,9.0,"https://www.360tr.com/tr/sivas-divrigi-ulu-cami/ibadet-yeri"]],
26:[[53.5,10.5,17.4,12.3,"https://cdn.mekan360.com/sanaltur/turkey/yozgat/merkez/merkez_yozgat_capanoglu_camii/merkez_yozgat_capanoglu_camii.html?rel=0"]],
};
const no = [7,8,13,14,27,28,21,22,31,32,15,16,25,26,24,23,19,20,11,12,30,29,9,10,17,18];
let html = '<div class="page tam" data-density="hard"><img src="kapak.jpg"></div>';
no.forEach((n, i) => {
  const s = i + 1;
  const dar = s == 15 ? 'right' : s == 16 ? 'left' : '';
  const stil = dar ? ` style="object-fit:contain;object-position:${dar};background:#2f9aa8"` : '';
  const ad = 'IMG-20261230-WA' + String(n).padStart(4, '0') + '.jpg';
  const link = (qr[s] || []).map(([x, y, w, h, u]) =>
    `<a href="${u}" target="_blank" style="position:absolute;left:${x}%;top:${y}%;width:${w}%;height:${h}%"></a>`).join('');
  html += `<div class="page tam"><img src="${ad}"${stil}>${link}</div>`;
});
html += '<div class="page tam" data-density="hard"><img src="arka.jpg"></div>';
document.getElementById('kitap').innerHTML = html;
const sayfalar = document.querySelectorAll('.page');
const sonSayfa = sayfalar.length - 2;
sayfalar.forEach((sayfa, i) => {
  if (i > 0 && i <= sonSayfa) {
    sayfa.insertAdjacentHTML('beforeend', '<div class="numara" style="bottom:4px;left:40%;right:40%;background:#fff;color:#000;border-radius:10px">' + i + '</div>');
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
