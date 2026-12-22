import {HEDIYE_KATALOGU, KatalogHediye} from "@/constants/hediyeKatalogu";

export type Oneri = KatalogHediye & { puan: number };

// Kişinin ilgi alanlarına ve yakınlığına göre katalogdan hediye önerir.
// - İlgi alanı tutuyorsa +3 puan
// - Yakınlığa özel hediyeyse +1 puan
// - Daha önce verilen / listede olan hediyeler önerilmez
export function hediyeOner(ilgiAlanlari: string[], yakinlik: string, mevcutHediyeler: string[], adet = 4): Oneri[] {
    if (ilgiAlanlari.length == 0) return [];

    const mevcut = mevcutHediyeler.map((ad) => ad.toLocaleLowerCase("tr"));

    return HEDIYE_KATALOGU
        .filter((h) => h.yakinlik.length == 0 || h.yakinlik.includes(yakinlik))
        .filter((h) => !mevcut.includes(h.ad.toLocaleLowerCase("tr")))
        .map((h) => {
            let puan = 0;
            if (ilgiAlanlari.includes(h.ilgi)) puan += 3;
            if (h.yakinlik.includes(yakinlik)) puan += 1;
            return {...h, puan};
        })
        .filter((h) => h.puan > 0)
        .sort((a, b) => b.puan - a.puan || a.fiyat - b.fiyat)
        .slice(0, adet);
}
