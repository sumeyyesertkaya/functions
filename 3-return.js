function ogrenciDurumu(vize, final, odev) {
    const ortalama = (vize * 0.3) + (final * 0.5) + (odev * 0.2);

    let harfNotu;
    let durum;

    if (ortalama >= 90) {
        harfNotu = "AA";
        durum = "Geçti";
    } else if (ortalama >= 80) {
        harfNotu = "BA";
        durum = "Geçti";
    } else if (ortalama >= 70) {
        harfNotu = "BB";
        durum = "Geçti";
    } else if (ortalama >= 60) {
        harfNotu = "CC";
        durum = "Geçti";
    } else if (ortalama >= 50) {
        harfNotu = "DD";
        durum = "Geçti";
    } else {
        harfNotu = "FF";
        durum = "Kaldı";
    }

    return {
        ortalama: Number(ortalama.toFixed(2)),
        harfNotu: harfNotu,
        durum: durum
    };
}

const ogrenci1 = ogrenciDurumu(80, 85, 90);
console.log(`Ortalama: ${ogrenci1.ortalama}`);
console.log(`Harf Notu: ${ogrenci1.harfNotu}`);
console.log(`Durum: ${ogrenci1.durum}`);
console.log("---");

const ogrenci2 = ogrenciDurumu(40, 45, 50);
console.log(`Ortalama: ${ogrenci2.ortalama}`);
console.log(`Harf Notu: ${ogrenci2.harfNotu}`);
console.log(`Durum: ${ogrenci2.durum}`);
