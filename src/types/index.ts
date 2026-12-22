import {FunctionReturnType} from "convex/server";
import {api} from "../../convex/_generated/api";

// Convex sorgularının döndürdüğü veri tipleri (bileşenlere prop olarak geçerken kullanılır)
export type YaklasanGun = FunctionReturnType<typeof api.ozelGunler.getYaklasanlar>[number];
export type KisiOzet = FunctionReturnType<typeof api.kisiler.getKisiler>[number];
export type HediyeDetay = FunctionReturnType<typeof api.hediyeler.getKisiHediyeleri>[number];
export type FiyatKaydi = NonNullable<FunctionReturnType<typeof api.hediyeler.getHediye>>["fiyatGecmisi"][number];
