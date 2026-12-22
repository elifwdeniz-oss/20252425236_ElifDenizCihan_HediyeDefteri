import {YaklasanGun} from "@/types";
import {girecegiYas, kalanGun, sonrakiTarih} from "@/utils/tarih";

export type YaklasanItem = {
    gun: YaklasanGun;
    sonraki: Date;       // bir sonraki kutlama tarihi
    kalan: number;       // kaç gün kaldı
    yas: number | null;  // doğum günüyse gireceği yaş
};

// Özel günleri bir sonraki tarihlerine göre hesaplar ve en yakından uzağa sıralar.
// (Ana ekran ve Takvim ekranı aynı hesabı kullanır.)
export function yaklasanlariHesapla(gunler: YaklasanGun[]): YaklasanItem[] {
    const sonuc: YaklasanItem[] = [];
    for (const gun of gunler) {
        const sonraki = sonrakiTarih(gun.tarih, gun.herYil);
        if (!sonraki) continue; // tek seferlik ve geçmiş günler gösterilmez
        sonuc.push({
            gun,
            sonraki,
            kalan: kalanGun(sonraki),
            yas: gun.baslik == "Doğum günü" ? girecegiYas(gun.tarih, sonraki) : null,
        });
    }
    return sonuc.sort((a, b) => a.kalan - b.kalan);
}
