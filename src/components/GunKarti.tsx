import {View, Text, Pressable} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import Avatar from "@/components/Avatar";
import {YaklasanGun} from "@/types";
import {AYLAR, isoTarih, tarihGoster} from "@/utils/tarih";

type Props = {
    gun: YaklasanGun;
    kalan: number;       // kaç gün kaldı
    sonraki: Date;       // bir sonraki kutlama tarihi
    ilk: boolean;        // listenin ilk satırı mı (üst köşeler yuvarlak)
    son: boolean;        // listenin son satırı mı (alt köşeler yuvarlak)
    takvim?: boolean;    // takvim görünümü: solda tarih kutusu, altta hediye durumu
    onPress: () => void;
};

// Yaklaşan özel gün satırı (satırlar alt alta tek bir kart gibi görünür)
const GunKarti = ({gun, kalan, sonraki, ilk, son, takvim = false, onPress}: Props) => {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);

    let gunYazi = `${kalan}g`;
    if (kalan == 0) gunYazi = "Bugün 🎉";
    if (kalan == 1) gunYazi = "Yarın";

    // Takvimde gösterilen hediye durumu
    let durumYazi = "Hediye yok";
    let durumRenk = colors.textMuted;
    if (gun.hazirSayisi > 0) {
        durumYazi = "Hediye Alındı";
        durumRenk = colors.success;
    } else if (gun.fikirSayisi > 0) {
        durumYazi = "Fikir Aşamasında";
        durumRenk = colors.primary;
    }

    return (
        <Pressable
            style={[homeStyles.listRow, ilk && homeStyles.listRowFirst, son && homeStyles.listRowLast]}
            onPress={onPress}
        >
            {takvim ? (
                <View style={homeStyles.dateBox}>
                    <Text style={homeStyles.dateBoxMonth}>
                        {AYLAR[sonraki.getMonth()].slice(0, 3).toLocaleUpperCase("tr")}
                    </Text>
                    <Text style={homeStyles.dateBoxDay}>{String(sonraki.getDate()).padStart(2, "0")}</Text>
                </View>
            ) : (
                <Avatar ad={gun.kisiAd} boyut={40}/>
            )}

            <View style={homeStyles.cardBody}>
                <Text style={homeStyles.rowName} numberOfLines={1}>{gun.kisiAd}</Text>
                {takvim ? (
                    <Text style={homeStyles.cardText}>
                        {gun.baslik} · <Text style={{color: durumRenk, fontWeight: "700"}}>{durumYazi}</Text>
                    </Text>
                ) : (
                    <Text style={homeStyles.cardText}>{gun.baslik} · {tarihGoster(isoTarih(sonraki))}</Text>
                )}
            </View>

            <Text style={[homeStyles.rowDays, kalan <= 7 && homeStyles.rowDaysSoon]}>{gunYazi}</Text>
        </Pressable>
    )
}
export default GunKarti
