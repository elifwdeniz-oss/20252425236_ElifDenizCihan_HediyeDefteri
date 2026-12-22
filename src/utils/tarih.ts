const GUN_MS = 24 * 60 * 60 * 1000;
export const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

// Bugünün tarihi (saat 00:00)
export function bugun() {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

// Date -> "YYYY-AA-GG"
export function isoTarih(d: Date) {
  const ay = String(d.getMonth() + 1).padStart(2, "0");
  const gun = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${ay}-${gun}`;
}

// Özel günün bir sonraki tarihini bulur.
// Her yıl tekrar ediyorsa: bu yılki tarih geçtiyse bir sonraki yıla atar.
// Tek seferlikse: geçtiyse null döner.
export function sonrakiTarih(tarih: string, herYil: boolean): Date | null {
  const [yil, ay, gun] = tarih.split("-").map(Number);
  const simdi = bugun();

  if (!herYil) {
    const t = new Date(yil, ay - 1, gun);
    return t >= simdi ? t : null;
  }

  let t = new Date(simdi.getFullYear(), ay - 1, gun);
  if (t < simdi) {
    t = new Date(simdi.getFullYear() + 1, ay - 1, gun);
  }
  return t;
}

// Bugünden o tarihe kaç gün kaldığı
export function kalanGun(tarih: Date) {
  return Math.round((tarih.getTime() - bugun().getTime()) / GUN_MS);
}

// Doğum gününde kaç yaşına gireceği
export function girecegiYas(dogumTarihi: string, sonraki: Date) {
  return sonraki.getFullYear() - Number(dogumTarihi.slice(0, 4));
}

export function kalanYazi(gun: number) {
  if (gun == 0) return "Bugün! 🎉";
  if (gun == 1) return "Yarın";
  return `${gun} gün kaldı`;
}

// "2004-12-25" -> "25 Aralık 2004"
export function tarihGoster(tarih: string) {
  const [yil, ay, gun] = tarih.slice(0, 10).split("-").map(Number);
  return `${gun} ${AYLAR[ay - 1]} ${yil}`;
}

// "2004-12-25" -> "25 Aralık"
export function gunAyGoster(tarih: string) {
  const [, ay, gun] = tarih.slice(0, 10).split("-").map(Number);
  return `${gun} ${AYLAR[ay - 1]}`;
}

// Formdaki "GG.AA.YYYY" yazısını "YYYY-AA-GG"ye çevirir, hatalıysa null döner
export function formdanTarih(yazi: string): string | null {
  const eslesme = yazi.trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
  if (!eslesme) return null;

  const gun = Number(eslesme[1]);
  const ay = Number(eslesme[2]);
  const yil = Number(eslesme[3]);
  const d = new Date(yil, ay - 1, gun);

  // 31.02.2004 gibi olmayan tarihleri yakalar
  if (d.getFullYear() != yil || d.getMonth() != ay - 1 || d.getDate() != gun) return null;
  return isoTarih(d);
}

// Para gösterimi: 1500 -> "1.500 TL"
export function paraYaz(tutar: number) {
  return Math.round(tutar).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " TL";
}

// Şu an: "YYYY-AA-GG SS:DD" (veri tabanına kaydedilen tarih biçimi)
export function simdiYazi() {
  const d = new Date();
  const saat = String(d.getHours()).padStart(2, "0");
  const dakika = String(d.getMinutes()).padStart(2, "0");
  return `${isoTarih(d)} ${saat}:${dakika}`;
}

// Bugünün yazısı: "22 Aralık 2026, Salı"
export function bugunYazi() {
  const GUNLER = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  const d = new Date();
  return `${d.getDate()} ${AYLAR[d.getMonth()]} ${d.getFullYear()}, ${GUNLER[d.getDay()]}`;
}
