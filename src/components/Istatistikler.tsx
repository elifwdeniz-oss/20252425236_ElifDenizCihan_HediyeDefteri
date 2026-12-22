import {View, Text} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import {useQuery} from "convex/react";
import {api} from "../../convex/_generated/api";
import {LinearGradient} from "expo-linear-gradient";
import Ionicons from "@react-native-vector-icons/ionicons";

// Genel sayılar (hocanın ProgressStats yapısıyla)
const Istatistikler = () => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    const istatistik = useQuery(api.ayarlar.getIstatistik);

    const kartlar = [
        {ikon: "people", sayi: istatistik?.kisiSayisi ?? 0, etiket: "Kişi", renkler: colors.gradients.primary, cizgi: colors.primary},
        {ikon: "calendar", sayi: istatistik?.gunSayisi ?? 0, etiket: "Özel gün", renkler: colors.gradients.accent, cizgi: colors.accent},
        {ikon: "bulb", sayi: istatistik?.fikirSayisi ?? 0, etiket: "Hediye fikri", renkler: colors.gradients.muted, cizgi: colors.textMuted},
        {ikon: "gift", sayi: istatistik?.verilenSayisi ?? 0, etiket: "Verilen hediye", renkler: colors.gradients.success, cizgi: colors.success},
    ];

    return (
        <View style={settingsStyles.section}>
            <Text style={settingsStyles.sectionTitle}>Özet</Text>
            <View style={settingsStyles.statsContainer}>
                {kartlar.map((kart) => (
                    <View key={kart.etiket} style={[settingsStyles.statCard, {borderLeftColor: kart.cizgi}]}>
                        <View style={settingsStyles.statIconContainer}>
                            <LinearGradient colors={kart.renkler} style={settingsStyles.statIcon}>
                                <Ionicons name={kart.ikon as any} size={20} color="#fff"/>
                            </LinearGradient>
                        </View>
                        <View>
                            <Text style={settingsStyles.statNumber}>{kart.sayi}</Text>
                            <Text style={settingsStyles.statLabel}>{kart.etiket}</Text>
                        </View>
                    </View>
                ))}
            </View>
        </View>
    )
}
export default Istatistikler
