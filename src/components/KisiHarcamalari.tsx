import {View, Text} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import {useQuery} from "convex/react";
import {api} from "../../convex/_generated/api";
import Avatar from "@/components/Avatar";
import {paraYaz} from "@/utils/tarih";

// Bu yıl kime ne kadar harcandığı (çubuklar sırayla bordo / altın)
const KisiHarcamalari = () => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);

    const ozet = useQuery(api.ayarlar.getButceOzeti, {yil: String(new Date().getFullYear())});
    if (!ozet || ozet.kisiler.length == 0) return null;

    return (
        <View style={settingsStyles.section}>
            <Text style={settingsStyles.sectionTitle}>Kişi Bazlı Harcama</Text>
            {ozet.kisiler.map((kisi, index) => {
                const yuzde = ozet.harcanan > 0 ? (kisi.toplam / ozet.harcanan) * 100 : 0;
                return (
                    <View key={kisi.ad} style={settingsStyles.personSpend}>
                        <View style={settingsStyles.personSpendTop}>
                            <View style={settingsStyles.personSpendLeft}>
                                <Avatar ad={kisi.ad} boyut={26}/>
                                <Text style={settingsStyles.personSpendName}>{kisi.ad}</Text>
                            </View>
                            <Text style={settingsStyles.personSpendValue}>{paraYaz(kisi.toplam)}</Text>
                        </View>
                        <View style={settingsStyles.thinBar}>
                            <View
                                style={{
                                    height: "100%",
                                    width: `${yuzde}%`,
                                    borderRadius: 3,
                                    backgroundColor: index % 2 == 0 ? colors.primary : colors.accent,
                                }}
                            />
                        </View>
                    </View>
                );
            })}
        </View>
    )
}
export default KisiHarcamalari
