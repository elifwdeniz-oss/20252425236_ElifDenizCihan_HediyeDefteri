// Hediye önerileri için hazır katalog.
// ilgi: hangi ilgi alanına uygun, fiyat: ortalama fiyat (TL),
// yakinlik: boşsa herkese uygun, doluysa sadece bu yakınlıklara önerilir.
export type KatalogHediye = {
    ad: string;
    ilgi: string;
    fiyat: number;
    yakinlik: string[];
};

export const HEDIYE_KATALOGU: KatalogHediye[] = [
    // Kahve
    {ad: "French press", ilgi: "Kahve", fiyat: 450, yakinlik: []},
    {ad: "Özel kavrulmuş kahve seti", ilgi: "Kahve", fiyat: 350, yakinlik: []},
    {ad: "Termos kupa", ilgi: "Kahve", fiyat: 300, yakinlik: []},
    {ad: "Kahve makinesi", ilgi: "Kahve", fiyat: 2500, yakinlik: ["Aile", "Sevgili"]},
    // Kitap
    {ad: "Kitap okuma lambası", ilgi: "Kitap", fiyat: 250, yakinlik: []},
    {ad: "E-kitap okuyucu", ilgi: "Kitap", fiyat: 3500, yakinlik: ["Aile", "Sevgili"]},
    {ad: "Kişiye özel ayraç", ilgi: "Kitap", fiyat: 120, yakinlik: []},
    {ad: "Sevdiği yazarın son kitabı", ilgi: "Kitap", fiyat: 200, yakinlik: []},
    // Müzik
    {ad: "Bluetooth hoparlör", ilgi: "Müzik", fiyat: 900, yakinlik: []},
    {ad: "Konser bileti", ilgi: "Müzik", fiyat: 1200, yakinlik: ["Sevgili", "Arkadaş"]},
    {ad: "Plak", ilgi: "Müzik", fiyat: 600, yakinlik: []},
    {ad: "Kablosuz kulaklık", ilgi: "Müzik", fiyat: 1000, yakinlik: []},
    // Teknoloji
    {ad: "Powerbank", ilgi: "Teknoloji", fiyat: 500, yakinlik: []},
    {ad: "Akıllı saat", ilgi: "Teknoloji", fiyat: 2500, yakinlik: ["Aile", "Sevgili"]},
    {ad: "Telefon tripodu", ilgi: "Teknoloji", fiyat: 300, yakinlik: []},
    // Spor
    {ad: "Takım forması", ilgi: "Spor", fiyat: 1500, yakinlik: []},
    {ad: "Akıllı su şişesi", ilgi: "Spor", fiyat: 400, yakinlik: []},
    {ad: "Spor çantası", ilgi: "Spor", fiyat: 700, yakinlik: []},
    // Oyun
    {ad: "Oyun kumandası", ilgi: "Oyun", fiyat: 1800, yakinlik: []},
    {ad: "Kutu oyunu", ilgi: "Oyun", fiyat: 600, yakinlik: []},
    {ad: "Oyun içi hediye kartı", ilgi: "Oyun", fiyat: 300, yakinlik: []},
    // Moda
    {ad: "Kaşmir şal", ilgi: "Moda", fiyat: 900, yakinlik: ["Aile", "Sevgili"]},
    {ad: "Deri cüzdan", ilgi: "Moda", fiyat: 700, yakinlik: []},
    {ad: "Gümüş kolye", ilgi: "Moda", fiyat: 1500, yakinlik: ["Sevgili", "Aile"]},
    // Bitki
    {ad: "Sukulent seti", ilgi: "Bitki", fiyat: 250, yakinlik: []},
    {ad: "Dekoratif saksı", ilgi: "Bitki", fiyat: 350, yakinlik: []},
    {ad: "Bonsai ağacı", ilgi: "Bitki", fiyat: 800, yakinlik: []},
    // Sanat
    {ad: "Akrilik boya seti", ilgi: "Sanat", fiyat: 450, yakinlik: []},
    {ad: "Seramik atölyesi", ilgi: "Sanat", fiyat: 900, yakinlik: []},
    {ad: "Müze kartı", ilgi: "Sanat", fiyat: 600, yakinlik: []},
    // Yemek
    {ad: "Yemek atölyesi", ilgi: "Yemek", fiyat: 1200, yakinlik: []},
    {ad: "Baharat seti", ilgi: "Yemek", fiyat: 300, yakinlik: []},
    {ad: "Döküm tava", ilgi: "Yemek", fiyat: 800, yakinlik: ["Aile"]},
    // Seyahat
    {ad: "Pasaport kılıfı", ilgi: "Seyahat", fiyat: 200, yakinlik: []},
    {ad: "Kazınabilir dünya haritası", ilgi: "Seyahat", fiyat: 350, yakinlik: []},
    {ad: "Kabin boy valiz", ilgi: "Seyahat", fiyat: 2000, yakinlik: ["Aile", "Sevgili"]},
    // Film
    {ad: "Dijital platform aboneliği", ilgi: "Film", fiyat: 400, yakinlik: []},
    {ad: "Mini projeksiyon cihazı", ilgi: "Film", fiyat: 2500, yakinlik: ["Sevgili"]},
    {ad: "Sinema bileti + mısır", ilgi: "Film", fiyat: 500, yakinlik: []},
];
