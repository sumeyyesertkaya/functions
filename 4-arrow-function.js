// Array metodlarıyla arrow function kullanımı
let urunler = [
    {isim: "Laptop", fiyat: 15000, kategori: "Elektronik"},
    {isim: "Masa", fiyat: 2000, kategori: "Mobilya"},
    {isim: "Mouse", fiyat: 300, kategori: "Elektronik"},
    {isim: "Sandalye", fiyat: 1500, kategori: "Mobilya"},
    {isim: "Klavye", fiyat: 800, kategori: "Elektronik"}
];

// Fiyatlara %18 KDV ekle
const kdvliUrunler = urunler.map(urun => ({
    ...urun,
    kdvsizFiyat: urun.fiyat,
    fiyat: urun.fiyat * 1.18
}));

console.log("KDV Eklenmiş Ürünler:");
kdvliUrunler.forEach(u => 
    console.log(`${u.isim}: ${u.fiyat.toFixed(2)} TL (KDV'siz: ${u.kdvsizFiyat} TL)`)
);

// Sadece elektronik ürünleri filtrele
const elektronikUrunler = urunler.filter(urun => urun.kategori === "Elektronik");

console.log("\nElektronik Ürünler:");
elektronikUrunler.forEach(u => console.log(`- ${u.isim}: ${u.fiyat} TL`));

// 1000 TL üstü ürün sayısı
const pahalıUrunSayisi = urunler.filter(u => u.fiyat > 1000).length;
console.log(`\n1000 TL üstü ürün sayısı: ${pahalıUrunSayisi}`);

// Toplam fiyat
const toplamFiyat = urunler.reduce((toplam, urun) => toplam + urun.fiyat, 0);
console.log(`Tüm ürünlerin toplam fiyatı: ${toplamFiyat} TL`);