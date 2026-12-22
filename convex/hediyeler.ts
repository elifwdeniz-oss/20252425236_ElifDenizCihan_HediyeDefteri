import {mutation, query, QueryCtx} from "./_generated/server";
import {ConvexError, v} from "convex/values";
import {Doc} from "./_generated/dataModel";

const durumValidator = v.union(v.literal("fikir"), v.literal("alindi"), v.literal("verildi"));

// Hediyeye kişi adı ve özel gün başlığını ekler
async function detayEkle(ctx: QueryCtx, hediye: Doc<"hediyeler">) {
    const kisi = await ctx.db.get(hediye.kisiId);
    const gun = hediye.ozelGunId ? await ctx.db.get(hediye.ozelGunId) : null;
    return {...hediye, kisiAd: kisi?.ad ?? "", gunBaslik: gun?.baslik ?? null};
}

// Bir kişinin hediyeleri (en yeni en üstte)
export const getKisiHediyeleri = query({
    args: {kisiId: v.id("kisiler")},
    handler: async (ctx, args) => {
        const hediyeler = await ctx.db
            .query("hediyeler")
            .withIndex("by_kisi", (q) => q.eq("kisiId", args.kisiId))
            .order("desc")
            .collect();
        const sonuc = [];
        for (const hediye of hediyeler) sonuc.push(await detayEkle(ctx, hediye));
        return sonuc;
    },
});

// Tek hediye + fiyat geçmişi
export const getHediye = query({
    args: {id: v.id("hediyeler")},
    handler: async (ctx, args) => {
        const hediye = await ctx.db.get(args.id);
        if (!hediye) return null;
        const fiyatGecmisi = await ctx.db
            .query("fiyatGecmisi")
            .withIndex("by_hediye", (q) => q.eq("hediyeId", args.id))
            .collect();
        return {...(await detayEkle(ctx, hediye)), fiyatGecmisi};
    },
});

// İstek listesi: henüz alınmamış hediyeler, hedef fiyata ulaşanlar en üstte
export const getIstekler = query({
    args: {},
    handler: async (ctx) => {
        const fikirler = await ctx.db
            .query("hediyeler")
            .withIndex("by_durum", (q) => q.eq("durum", "fikir"))
            .order("desc")
            .collect();
        const sonuc = [];
        for (const hediye of fikirler) sonuc.push(await detayEkle(ctx, hediye));

        const ulastiMi = (h: Doc<"hediyeler">) => h.hedefFiyat != undefined && h.fiyat <= h.hedefFiyat;
        return sonuc.sort((a, b) => Number(ulastiMi(b)) - Number(ulastiMi(a)));
    },
});

// Hediye ekleme
export const hediyeEkle = mutation({
    args: {
        kisiId: v.id("kisiler"),
        ozelGunId: v.optional(v.id("ozelGunler")),
        ad: v.string(),
        fiyat: v.number(),
        hedefFiyat: v.optional(v.number()),
        link: v.optional(v.string()),
        durum: durumValidator,
        tarih: v.string(), // telefondaki şimdiki zaman
    },
    handler: async (ctx, args) => {
        const {tarih, ...bilgiler} = args;
        const hediyeId = await ctx.db.insert("hediyeler", {
            ...bilgiler,
            alinmaTarihi: args.durum == "fikir" ? undefined : tarih,
        });
        // İlk fiyatı geçmişe kaydet
        if (args.fiyat > 0) {
            await ctx.db.insert("fiyatGecmisi", {hediyeId, fiyat: args.fiyat, tarih});
        }
        return hediyeId;
    },
});

// Hediye güncelleme (fiyat değiştiyse geçmişe de eklenir)
export const hediyeGuncelle = mutation({
    args: {
        id: v.id("hediyeler"),
        ozelGunId: v.optional(v.id("ozelGunler")),
        ad: v.string(),
        fiyat: v.number(),
        hedefFiyat: v.optional(v.number()),
        link: v.optional(v.string()),
        durum: durumValidator,
        tarih: v.string(),
    },
    handler: async (ctx, args) => {
        const eski = await ctx.db.get(args.id);
        if (!eski) throw new ConvexError("Hediye bulunamadı!");

        await ctx.db.patch(args.id, {
            ozelGunId: args.ozelGunId,
            ad: args.ad,
            fiyat: args.fiyat,
            hedefFiyat: args.hedefFiyat,
            link: args.link,
            durum: args.durum,
            alinmaTarihi: args.durum == "fikir" ? undefined : (eski.alinmaTarihi ?? args.tarih),
        });

        if (eski.fiyat != args.fiyat) {
            await ctx.db.insert("fiyatGecmisi", {hediyeId: args.id, fiyat: args.fiyat, tarih: args.tarih});
        }
    },
});

// Durum değiştirme: Fikir → Alındı → Verildi
export const durumDegistir = mutation({
    args: {id: v.id("hediyeler"), durum: durumValidator, tarih: v.string()},
    handler: async (ctx, args) => {
        const hediye = await ctx.db.get(args.id);
        if (!hediye) throw new ConvexError("Hediye bulunamadı!");
        await ctx.db.patch(args.id, {
            durum: args.durum,
            alinmaTarihi: args.durum == "fikir" ? undefined : (hediye.alinmaTarihi ?? args.tarih),
        });
    },
});

// Mağazada yeni fiyat görülünce: fiyat güncellenir ve geçmişe eklenir
export const fiyatGuncelle = mutation({
    args: {id: v.id("hediyeler"), fiyat: v.number(), tarih: v.string()},
    handler: async (ctx, args) => {
        await ctx.db.patch(args.id, {fiyat: args.fiyat});
        await ctx.db.insert("fiyatGecmisi", {hediyeId: args.id, fiyat: args.fiyat, tarih: args.tarih});
    },
});

// Hediye silme (fiyat geçmişiyle birlikte)
export const hediyeSil = mutation({
    args: {id: v.id("hediyeler")},
    handler: async (ctx, args) => {
        const kayitlar = await ctx.db
            .query("fiyatGecmisi")
            .withIndex("by_hediye", (q) => q.eq("hediyeId", args.id))
            .collect();
        for (const kayit of kayitlar) await ctx.db.delete(kayit._id);
        await ctx.db.delete(args.id);
    },
});
