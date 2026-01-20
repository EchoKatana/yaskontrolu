const yasInput = document.querySelector("#yasInput")
const kontrolButonu = document.querySelector("#kontrolButonu")
const sonuc = document.querySelector("#sonuc")

kontrolButonu.addEventListener("click", () => {
let yasMetni = yasInput.value;
    let yas = Number(yasMetni);
    if (yasMetni === "" || isNaN(yas)) {  //iki ayrı satırda kontrol edesim gelmedi, burada hem boş olma hemde geçerli olmama durumunu kontrol ettim
        sonuc.textContent = "Lütfen geçerli bir yaş giriniz.";
        sonuc.style.color = "red"; //hata mesajını kırmızı yapıyoruz
    }
    else if (yas < 0) { //yaş negatif olamaz
        sonuc.textContent = "Yaş negatif olur mu..";
        sonuc.style.color = "red"; //hata mesajı(yine kırmızı)
    }
    else if (yas < 18) { //pdfte belirtilen 18 yaş altı durumu
        sonuc.textContent = "Giriş yasak :(";
        sonuc.style.color = "red"; //yine giriş yapamadık, hata mesajı
    }
        else if (yas > 120) { //insan yaşı için mantıklı bir üst sınır koydum
        sonuc.textContent = "Mezardan mı bağlanıyorsun?";
        sonuc.style.color = "red"; //hata mesajı
    }
    else if (yas >= 65) { //pdfte belirtilen 65 yaş üstü durumu
        sonuc.textContent = "Özel izin gerekli";
        sonuc.style.color = "orange"; //uyarı mesajı, kırmızı değil
    }

    else { //eğer kontrol edilen her şeyden geçerse en son durum budur
        sonuc.textContent = "Giriş serbest :)";
        sonuc.style.color = "green"; //başarılı mesajı, yeşil yapıyoruz
    }
});