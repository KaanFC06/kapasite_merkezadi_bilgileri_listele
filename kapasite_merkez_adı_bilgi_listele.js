const merkezler = [
  { ad: "Anadolu Teknoloji Merkezi", kapasite: 150 },
  { ad: "Kızılay Eğitim Salonu", kapasite: 80 },
  { ad: "Çankaya İnovasyon Üssü", kapasite: 240 },
  { ad: "Başkent Kültür Merkezi", kapasite: 320 }
];
const kapsayici = document.getElementById("merkez-listesi");

function kartOlustur(merkez) {
  const kart = document.createElement("article");
  kart.className = "merkez-kart";

  const baslik = document.createElement("h3");
  baslik.textContent = merkez.ad;

  const kapasiteMetni = document.createElement("p");
  kapasiteMetni.textContent = `Kapasite: ${merkez.kapasite} kişi`;

  kart.append(baslik, kapasiteMetni);
  return kart;
}
function merkezleriEkranaBas(liste) {
  kapsayici.textContent = "";

  if (!Array.isArray(liste) || liste.length === 0) {
    kapsayici.textContent = "Gösterilecek merkez bulunamadı.";
    return;
  }

  const parca = document.createDocumentFragment();
  liste.forEach((merkez) => {
    parca.appendChild(kartOlustur(merkez));
  });

  kapsayici.appendChild(parca);
}

merkezleriEkranaBas(merkezler);
