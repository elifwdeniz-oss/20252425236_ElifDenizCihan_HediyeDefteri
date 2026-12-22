// Türkçe yazı yardımcıları

const UNLULER = "aeıioöuüAEIİOÖUÜ";

// İsmin sonuna iyelik (tamlayan) eki ekler: Zeynep -> Zeynep'in, Ayşe -> Ayşe'nin, Mert -> Mert'in
export function tamlayanEki(ad: string) {
    const kucuk = ad.toLocaleLowerCase("tr");
    // Son ünlü harfi bul
    let sonUnlu = "e";
    for (let i = kucuk.length - 1; i >= 0; i--) {
        if (UNLULER.includes(kucuk[i])) {
            sonUnlu = kucuk[i];
            break;
        }
    }
    let ek = "in";
    if (sonUnlu == "a" || sonUnlu == "ı") ek = "ın";
    if (sonUnlu == "o" || sonUnlu == "u") ek = "un";
    if (sonUnlu == "ö" || sonUnlu == "ü") ek = "ün";

    // Ünlüyle bitiyorsa araya "n" girer
    const unluyleBitiyor = UNLULER.includes(kucuk[kucuk.length - 1]);
    return `${ad}'${unluyleBitiyor ? "n" : ""}${ek}`;
}

// İsmin baş harfleri: "Batuhan Kaya" -> "BK", "Annem" -> "AN"
export function basHarfler(ad: string) {
    const kelimeler = ad.trim().split(" ").filter((k) => k != "");
    if (kelimeler.length >= 2) {
        return (kelimeler[0][0] + kelimeler[1][0]).toLocaleUpperCase("tr");
    }
    return ad.slice(0, 2).toLocaleUpperCase("tr");
}
