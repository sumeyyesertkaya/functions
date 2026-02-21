function restoranMenu(yemekAdi, fiyat, kategori, kalorisi){
    let menu=`${kategori.toUpperCase()} ${yemekAdi}
    Fiyat: ${fiyat} TL
    Kalori: ${kalorisi} kcal`;
    console.log(menu);

}

restoranMenu("Tavuk Şiş", 120, "Ana Yemek", 300);

