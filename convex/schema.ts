import {defineSchema, defineTable} from "convex/server";
import {v} from "convex/values";

export default defineSchema({
    // Hediye alınacak / kutlanacak kişiler
    kisiler: defineTable({
        ad: v.string(),
        yakinlik: v.string(), // Aile, Arkadaş, Sevgili, İş, Diğer
        notlar: v.string(),   // Neleri sever? (renk, beden...)
        ilgiAlanlari: v.optional(v.array(v.string())), // Kahve, Kitap, Müzik... (öneriler buna göre)
    }),

    // Kişilere ait özel günler (doğum günü, yıldönümü...)
    ozelGunler: defineTable({
        kisiId: v.id("kisiler"),
        baslik: v.string(),
        tarih: v.string(),    // "YYYY-AA-GG"
        herYil: v.boolean(),  // her yıl tekrar ediyor mu?
    }).index("by_kisi", ["kisiId"]),

    // Hediye fikirleri, alınan ve verilen hediyeler
    hediyeler: defineTable({
        kisiId: v.id("kisiler"),
        ozelGunId: v.optional(v.id("ozelGunler")),
        ad: v.string(),
        fiyat: v.number(),
        hedefFiyat: v.optional(v.number()),
        link: v.optional(v.string()),
        durum: v.union(v.literal("fikir"), v.literal("alindi"), v.literal("verildi")),
        alinmaTarihi: v.optional(v.string()),
    })
        .index("by_kisi", ["kisiId"])
        .index("by_ozel_gun", ["ozelGunId"])
        .index("by_durum", ["durum"]),

    // Her fiyat değişikliğinin kaydı (fiyat takibi grafiği için)
    fiyatGecmisi: defineTable({
        hediyeId: v.id("hediyeler"),
        fiyat: v.number(),
        tarih: v.string(),
    }).index("by_hediye", ["hediyeId"]),

    // Uygulama ayarları (yıllık bütçe)
    ayarlar: defineTable({
        anahtar: v.string(),
        deger: v.number(),
    }).index("by_anahtar", ["anahtar"]),
});
