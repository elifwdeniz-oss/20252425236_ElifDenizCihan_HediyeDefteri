import {mutation} from "./_generated/server";
import {v} from "convex/values";

// "bugun" tarihinden gunSonra gün sonrasının ay-gününü, verilen yılla birleştirir
function tarihOlustur(bugun: string, gunSonra: number, yil: number) {
    const [y, a, g] = bugun.split("-").map(Number);
    const d = new Date(Date.UTC(y, a - 1, g + gunSonra));
    const ay = String(d.getUTCMonth() + 1).padStart(2, "0");
    const gun = String(d.getUTCDate()).padStart(2, "0");
    return `${yil}-${ay}-${gun}`;
}

// "bugun" tarihinden gunOnce gün öncesi (fiyat geçmişi için)
function gecmisTarih(bugun: string, gunOnce: number) {
    const [y, a, g] = bugun.split("-").map(Number);
    const d = new Date(Date.UTC(y, a - 1, g - gunOnce));
    return d.toISOString().slice(0, 10) + " 12:00";
}

// Sunumda göstermek için örnek kişiler, günler ve hediyeler ekler
export const ornekVeriEkle = mutation({
    args: {bugun: v.string(), simdi: v.string()}, // telefondan: "YYYY-AA-GG" ve "YYYY-AA-GG SS:DD"
    handler: async (ctx, args) => {
        const yil = Number(args.bugun.slice(0, 4));

        // Zeynep: doğum günü 3 gün sonra, istediği kulaklığın fiyatı takipte
        const zeynep = await ctx.db.insert("kisiler", {
            ad: "Zeynep",
            yakinlik: "Arkadaş",
            notlar: "En sevdiği renk yeşil. Kulaklığı bozuldu, yenisini istiyor.",
            ilgiAlanlari: ["Kahve", "Kitap", "Müzik"],
        });
        const zeynepGun = await ctx.db.insert("ozelGunler", {
            kisiId: zeynep, baslik: "Doğum günü", tarih: tarihOlustur(args.bugun, 3, 2004), herYil: true,
        });
        // Geçen yıl verilen hediye: "Bunu zaten vermiştin" uyarısını göstermek için
        await ctx.db.insert("hediyeler", {
            kisiId: zeynep, ad: "Kahve kupası", fiyat: 250, durum: "verildi", alinmaTarihi: `${yil - 1}-06-15 12:00`,
        });
        const kulaklik = await ctx.db.insert("hediyeler", {
            kisiId: zeynep, ozelGunId: zeynepGun, ad: "Kablosuz kulaklık", fiyat: 520, hedefFiyat: 500,
            link: "https://www.trendyol.com", durum: "fikir",
        });
        for (const [fiyat, gunOnce] of [[650, 20], [590, 10], [520, 2]]) {
            await ctx.db.insert("fiyatGecmisi", {hediyeId: kulaklik, fiyat, tarih: gecmisTarih(args.bugun, gunOnce)});
        }

        // Annem: doğum günü 12 gün sonra, hediyesi alındı
        const anne = await ctx.db.insert("kisiler", {
            ad: "Annem", yakinlik: "Aile", notlar: "El yapımı şeyleri çok seviyor.",
            ilgiAlanlari: ["Bitki", "Yemek", "Moda"],
        });
        const anneGun = await ctx.db.insert("ozelGunler", {
            kisiId: anne, baslik: "Doğum günü", tarih: tarihOlustur(args.bugun, 12, 1975), herYil: true,
        });
        await ctx.db.insert("hediyeler", {
            kisiId: anne, ozelGunId: anneGun, ad: "Kaşmir şal", fiyat: 900, durum: "alindi", alinmaTarihi: args.simdi,
        });

        // Sevgilim: yıldönümü 40 gün sonra, plak çalar istiyor
        const sevgili = await ctx.db.insert("kisiler", {
            ad: "Sevgilim", yakinlik: "Sevgili", notlar: "Plak biriktirmek istiyor.",
            ilgiAlanlari: ["Müzik", "Film", "Seyahat"],
        });
        const yildonumu = await ctx.db.insert("ozelGunler", {
            kisiId: sevgili, baslik: "Yıldönümü", tarih: tarihOlustur(args.bugun, 40, 2024), herYil: true,
        });
        await ctx.db.insert("ozelGunler", {
            kisiId: sevgili, baslik: "Doğum günü", tarih: tarihOlustur(args.bugun, 95, 2003), herYil: true,
        });
        const pikap = await ctx.db.insert("hediyeler", {
            kisiId: sevgili, ozelGunId: yildonumu, ad: "Pikap (plak çalar)", fiyat: 2400, hedefFiyat: 2000,
            link: "https://www.trendyol.com", durum: "fikir",
        });
        await ctx.db.insert("fiyatGecmisi", {hediyeId: pikap, fiyat: 2400, tarih: gecmisTarih(args.bugun, 5)});

        // Mert: doğum günü uzak, henüz hediye yok
        const mert = await ctx.db.insert("kisiler", {
            ad: "Mert", yakinlik: "Arkadaş", notlar: "Fenerbahçe taraftarı.",
            ilgiAlanlari: ["Spor", "Oyun", "Teknoloji"],
        });
        await ctx.db.insert("ozelGunler", {
            kisiId: mert, baslik: "Doğum günü", tarih: tarihOlustur(args.bugun, 150, 2005), herYil: true,
        });
    },
});
