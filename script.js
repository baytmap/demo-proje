// Ekip Yapılacaklar Listesi - Git & GitHub eğitimi demo projesi

const form = document.getElementById("gorev-formu");
const girdi = document.getElementById("gorev-girdisi");
const liste = document.getElementById("gorev-listesi");
const sayac = document.getElementById("sayac");
const temizleButonu = document.getElementById("temizle-butonu");

// Görevler tarayıcıda saklanır, sayfa yenilense de kaybolmaz
let gorevler = JSON.parse(localStorage.getItem("gorevler") || "[]");

function kaydet() {
  localStorage.setItem("gorevler", JSON.stringify(gorevler));
}

function ciz() {
  liste.innerHTML = "";

  gorevler.forEach((gorev, index) => {
    const li = document.createElement("li");
    if (gorev.tamamlandi) li.classList.add("tamamlandi");

    const metin = document.createElement("span");
    metin.textContent = gorev.metin;
    metin.title = "Tamamlandı olarak işaretlemek için tıkla";
    metin.addEventListener("click", () => {
      gorev.tamamlandi = !gorev.tamamlandi;
      kaydet();
      ciz();
    });

    const sil = document.createElement("button");
    sil.className = "sil";
    sil.textContent = "Sil";
    sil.addEventListener("click", () => {
      gorevler.splice(index, 1);
      kaydet();
      ciz();
    });

    li.append(metin, sil);
    liste.appendChild(li);
  });

  const kalan = gorevler.filter((g) => !g.tamamlandi).length;
  sayac.textContent = `${kalan} görev kaldı / toplam ${gorevler.length}`;
}

form.addEventListener("submit", (olay) => {
  olay.preventDefault();
  const metin = girdi.value.trim();
  if (!metin) return;

  gorevler.push({ metin, tamamlandi: false });
  girdi.value = "";
  kaydet();
  ciz();
});

temizleButonu.addEventListener("click", () => {
  gorevler = gorevler.filter((g) => !g.tamamlandi);
  kaydet();
  ciz();
});

ciz();
