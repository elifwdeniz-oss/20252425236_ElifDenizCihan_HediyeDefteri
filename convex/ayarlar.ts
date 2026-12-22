import {mutation, query} from "./_generated/server";
import {v} from "convex/values";

const VARSAYILAN_BUTCE = 5000;

// Yıllık bütçe ve o yılki harcamalar
export const getButceOzeti = query({
    args: {yil: v.string()}, // örn. "2026" (telefondan gönderilir)
    handler: async (ctx, args) => {
        const ayar = await ctx.db
            .query("ayarlar")
            .withIndex("by_anahtar", (q) => q.eq("anahtar", "yillikButce"))
            .unique();

        // O yıl alınan veya verilen hediyeler
        const hediyeler = (await ctx.db.query("hediyeler").collect()).filter(
            (h) => h.durum != "fikir" && h.alinmaTarihi?.startsWith(args.yil)
        );

        const kisiToplam: Record<string, number> = {};
        const yakinlikToplam: Record<string, number> = {};
        for (const hediye of hediyeler) {
            const kisi = await ctx.db.get(hediye.kisiId);
            if (!kisi) continue;
            kisiToplam[kisi.ad] = (kisiToplam[kisi.ad] ?? 0) + hediye.fiyat;
            yakinlikToplam[kisi.yakinlik] = (yakinlikToplam[kisi.yakinlik] ?? 0) + hediye.fiyat;
        }

        return {
            butce: ayar?.deger ?? VARSAYILAN_BUTCE,
            harcanan: hediyeler.reduce((toplam, h) => toplam + h.fiyat, 0),
            hediyeSayisi: hediyeler.length,
            kisiler: Object.entries(kisiToplam)
                .map(([ad, toplam]) => ({ad, toplam}))
                .sort((a, b) => b.toplam - a.toplam)
                .slice(0, 5),
            yakinliklar: Object.entries(yakinlikToplam)
                .map(([yakinlik, toplam]) => ({yakinlik, toplam}))
                .sort((a, b) => b.toplam - a.toplam),
        };
    },
});

// Yıllık bütçeyi kaydetme
export const butceGuncelle = mutation({
    args: {tutar: v.number()},
    handler: async (ctx, args) => {
        const ayar = await ctx.db
            .query("ayarlar")
            .withIndex("by_anahtar", (q) => q.eq("anahtar", "yillikButce"))
            .unique();
        if (ayar) {
            await ctx.db.patch(ayar._id, {deger: args.tutar});
        } else {
            await ctx.db.insert("ayarlar", {anahtar: "yillikButce", deger: args.tutar});
        }
    },
});

// Ayarlar ekranındaki genel sayılar
export const getIstatistik = query({
    args: {},
    handler: async (ctx) => {
        const kisiler = await ctx.db.query("kisiler").collect();
        const gunler = await ctx.db.query("ozelGunler").collect();
        const hediyeler = await ctx.db.query("hediyeler").collect();
        return {
            kisiSayisi: kisiler.length,
            gunSayisi: gunler.length,
            fikirSayisi: hediyeler.filter((h) => h.durum == "fikir").length,
            verilenSayisi: hediyeler.filter((h) => h.durum == "verildi").length,
        };
    },
});

// Tehlike bölgesi: bütün verileri siler
export const tumVerileriSil = mutation({
    args: {},
    handler: async (ctx) => {
        let silinen = 0;
        for (const tablo of ["fiyatGecmisi", "hediyeler", "ozelGunler", "kisiler", "ayarlar"] as const) {
            const kayitlar = await ctx.db.query(tablo).collect();
            for (const kayit of kayitlar) await ctx.db.delete(kayit._id);
            silinen += kayitlar.length;
        }
        return {deleteCount: silinen};
    },
});
