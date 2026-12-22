import {mutation, query} from "./_generated/server";
import {ConvexError, v} from "convex/values";

// Tüm kişiler, hediye sayısı ve harcanan tutarla birlikte
export const getKisiler = query({
    args: {},
    handler: async (ctx) => {
        const kisiler = await ctx.db.query("kisiler").collect();
        const sonuc = [];
        for (const kisi of kisiler) {
            const hediyeler = await ctx.db
                .query("hediyeler")
                .withIndex("by_kisi", (q) => q.eq("kisiId", kisi._id))
                .collect();
            const harcanan = hediyeler
                .filter((h) => h.durum != "fikir")
                .reduce((toplam, h) => toplam + h.fiyat, 0);
            // Kişi kartında "sıradaki özel gün"ü göstermek için günleri de gönder
            const gunler = await ctx.db
                .query("ozelGunler")
                .withIndex("by_kisi", (q) => q.eq("kisiId", kisi._id))
                .collect();
            sonuc.push({...kisi, hediyeSayisi: hediyeler.length, harcanan, gunler});
        }
        return sonuc.sort((a, b) => a.ad.localeCompare(b.ad, "tr"));
    },
});

// Tek bir kişi
export const getKisi = query({
    args: {id: v.id("kisiler")},
    handler: async (ctx, args) => {
        return await ctx.db.get(args.id);
    },
});

// Kişi ekleme (doğum günü yazıldıysa özel gün olarak da eklenir)
export const kisiEkle = mutation({
    args: {
        ad: v.string(),
        yakinlik: v.string(),
        notlar: v.string(),
        ilgiAlanlari: v.array(v.string()),
        dogumGunu: v.optional(v.string()),
    },
    handler: async (ctx, args) => {
        const kisiId = await ctx.db.insert("kisiler", {
            ad: args.ad,
            yakinlik: args.yakinlik,
            notlar: args.notlar,
            ilgiAlanlari: args.ilgiAlanlari,
        });
        if (args.dogumGunu) {
            await ctx.db.insert("ozelGunler", {
                kisiId,
                baslik: "Doğum günü",
                tarih: args.dogumGunu,
                herYil: true,
            });
        }
        return kisiId;
    },
});

// Kişi güncelleme
export const kisiGuncelle = mutation({
    args: {
        id: v.id("kisiler"),
        ad: v.string(),
        yakinlik: v.string(),
        notlar: v.string(),
        ilgiAlanlari: v.array(v.string()),
    },
    handler: async (ctx, args) => {
        const kisi = await ctx.db.get(args.id);
        if (!kisi) throw new ConvexError("Kişi bulunamadı!");
        await ctx.db.patch(args.id, {
            ad: args.ad,
            yakinlik: args.yakinlik,
            notlar: args.notlar,
            ilgiAlanlari: args.ilgiAlanlari,
        });
    },
});

// Kişiyi ve ona ait her şeyi silme
export const kisiSil = mutation({
    args: {id: v.id("kisiler")},
    handler: async (ctx, args) => {
        const hediyeler = await ctx.db
            .query("hediyeler")
            .withIndex("by_kisi", (q) => q.eq("kisiId", args.id))
            .collect();
        for (const hediye of hediyeler) {
            const kayitlar = await ctx.db
                .query("fiyatGecmisi")
                .withIndex("by_hediye", (q) => q.eq("hediyeId", hediye._id))
                .collect();
            for (const kayit of kayitlar) await ctx.db.delete(kayit._id);
            await ctx.db.delete(hediye._id);
        }

        const gunler = await ctx.db
            .query("ozelGunler")
            .withIndex("by_kisi", (q) => q.eq("kisiId", args.id))
            .collect();
        for (const gun of gunler) await ctx.db.delete(gun._id);

        await ctx.db.delete(args.id);
    },
});
