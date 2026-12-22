import {ColorScheme} from "@/hooks/useTheme";

export type HediyeDurum = "fikir" | "alindi" | "verildi";

export const YAKINLIKLAR = ["Aile", "Arkadaş", "Sevgili", "İş", "Diğer"];

export const GUN_BASLIKLARI = ["Doğum günü", "Yıldönümü", "Mezuniyet", "Yeni yıl", "Diğer"];

export const HEDIYE_DURUMLARI: { deger: HediyeDurum; ad: string; ikon: string }[] = [
    {deger: "fikir", ad: "Fikir", ikon: "bulb"},
    {deger: "alindi", ad: "Alındı", ikon: "bag-check"},
    {deger: "verildi", ad: "Verildi", ikon: "gift"},
];

// Duruma göre renk geçişi (gradient)
export const durumRenkleri = (durum: HediyeDurum, colors: ColorScheme) => {
    if (durum == "alindi") return colors.gradients.warning;
    if (durum == "verildi") return colors.gradients.success;
    return colors.gradients.primary;
};

export const gunIkonu = (baslik: string) => {
    if (baslik == "Doğum günü") return "balloon";
    if (baslik == "Yıldönümü") return "heart";
    if (baslik == "Mezuniyet") return "school";
    if (baslik == "Yeni yıl") return "snow";
    return "calendar";
};

// Kişinin ilgi alanları (hediye önerileri bunlara göre yapılır)
export const ILGI_ALANLARI: { ad: string; ikon: string }[] = [
    {ad: "Kahve", ikon: "cafe"},
    {ad: "Kitap", ikon: "book"},
    {ad: "Müzik", ikon: "musical-notes"},
    {ad: "Teknoloji", ikon: "phone-portrait"},
    {ad: "Spor", ikon: "football"},
    {ad: "Oyun", ikon: "game-controller"},
    {ad: "Moda", ikon: "shirt"},
    {ad: "Bitki", ikon: "leaf"},
    {ad: "Sanat", ikon: "color-palette"},
    {ad: "Yemek", ikon: "restaurant"},
    {ad: "Seyahat", ikon: "airplane"},
    {ad: "Film", ikon: "film"},
];

export const ilgiIkonu = (ilgi: string) => {
    const bulunan = ILGI_ALANLARI.find((i) => i.ad == ilgi);
    return bulunan ? bulunan.ikon : "star";
};
