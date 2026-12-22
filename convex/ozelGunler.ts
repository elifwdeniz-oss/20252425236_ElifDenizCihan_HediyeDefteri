import {mutation, query} from "./_generated/server";
import {v} from "convex/values";

// Bir kişinin özel günleri
export const getKisiGunleri = query({
    args: {kisiId: v.id("kisiler")},
    handler: async (ctx, args) => {
        return await ctx.db
            .query("ozelGunler")
            .withIndex("by_kisi", (q) => q.eq("kisiId", args.kisiId))
            .collect();
    },
});

// Ana ekran için: tüm özel günler + kişi adı + hediye durumu
// (Kaç gün kaldığı telefonda hesaplanır, çünkü "bugün" kullanıcıya göre değişir)
export const getYaklasanlar = query({
    args: {},
    handler: async (ctx) => {
        const gunler = await ctx.db.query("ozelGunler").collect();
        const sonuc = [];
        for (const gun of gunler) {
            const kisi = await ctx.db.get(gun.kisiId);
            if (!kisi) continue;
            const hediyeler = await ctx.db
                .query("hediyeler")
                .withIndex("by_ozel_gun", (q) => q.eq("ozelGunId", gun._id))
                .collect();
            sonuc.push({
                ...gun,
                kisiAd: kisi.ad,
                kisiYakinlik: kisi.yakinlik,
                fikirSayisi: hediyeler.filter((h) => h.durum == "fikir").length,
                hazirSayisi: hediyeler.filter((h) => h.durum != "fikir").length,
            });
        }
        return sonuc;
    },
});

// Özel gün ekleme
export const gunEkle = mutation({
    args: {
        kisiId: v.id("kisiler"),
        baslik: v.string(),
        tarih: v.string(),
        herYil: v.boolean(),
    },
    handler: async (ctx, args) => {
        return await ctx.db.insert("ozelGunler", args);
    },
});

// Özel gün silme: bu güne bağlı hediyeler silinmez, sadece bağlantısı kalkar
export const gunSil = mutation({
    args: {id: v.id("ozelGunler")},
    handler: async (ctx, args) => {
        const hediyeler = await ctx.db
            .query("hediyeler")
            .withIndex("by_ozel_gun", (q) => q.eq("ozelGunId", args.id))
            .collect();
        for (const hediye of hediyeler) {
            await ctx.db.patch(hediye._id, {ozelGunId: undefined});
        }
        await ctx.db.delete(args.id);
    },
});
