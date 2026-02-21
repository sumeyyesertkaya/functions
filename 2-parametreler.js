    function pizzaSiparisi (boyut="orta", malzemeler="sade", icecek= false, adres="Gel-Al" ){
        let toplam=0;
        if(boyut==="küçük"){
            toplam+=80;
        }
        else if(boyut==="orta"){
            toplam+=120;
        }
        else if(boyut==="büyük"){
            toplam+=150;
        }
       
        if(malzemeler==="sade"){
            toplam+=0;
        }
        else if(malzemeler==="karışık"){
            toplam+=20;
        }
        else if(malzemeler==="vejeteryan"){
            toplam+=15;
        }

        if(icecek===true){
            toplam+=15;
        }
    
        if (adres!=="Gel-Al"){
            toplam+=25;
        }
        console.log(`-----Pizza Siparişi-----
            Boyut=${boyut}
            Malzemeler=${malzemeler}
            İçecek=${icecek}
            Teslimat=${adres}
            Toplam Fiyat=${toplam} TL`);
}
pizzaSiparisi("büyük", "karışık", true, "Ev Adresi");