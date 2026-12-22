import {View, Text, Pressable} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import Ionicons from "@react-native-vector-icons/ionicons";
import Avatar from "@/components/Avatar";
import {KisiOzet} from "@/types";
import {isoTarih, kalanGun, sonrakiTarih, tarihGoster} from "@/utils/tarih";

// Kişiler listesindeki kart: baş harfler, isim, yakınlık etiketi, sıradaki özel gün
const KisiKart = ({kisi, onPress}: { kisi: KisiOzet; onPress: () => void }) => {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);

    // Kişinin en yakın özel gününü bul
    let siradaki = "Özel gün yok";
    let enAz = Infinity;
    for (const gun of kisi.gunler) {
        const sonraki = sonrakiTarih(gun.tarih, gun.herYil);
        if (sonraki && kalanGun(sonraki) < enAz) {
            enAz = kalanGun(sonraki);
            siradaki = `${gun.baslik} · ${tarihGoster(isoTarih(sonraki))}`;
        }
    }

    return (
        <Pressable style={homeStyles.cardWrapper} onPress={onPress}>
            <View style={homeStyles.card}>
                <Avatar ad={kisi.ad} boyut={44}/>
                <View style={homeStyles.cardBody}>
                    <View style={homeStyles.nameRow}>
                        <Text style={homeStyles.cardTitle} numberOfLines={1}>{kisi.ad}</Text>
                        <View style={homeStyles.relationTag}>
                            <Text style={homeStyles.relationTagText}>{kisi.yakinlik}</Text>
                        </View>
                    </View>
                    <Text style={homeStyles.cardText}>{siradaki} · {kisi.hediyeSayisi} hediye</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.accent}/>
            </View>
        </Pressable>
    )
}
export default KisiKart
