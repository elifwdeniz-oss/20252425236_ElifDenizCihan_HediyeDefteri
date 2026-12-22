import {View, Text, Pressable} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";

type Kutu = {
    etiket: string;  // üstteki küçük başlık
    deger: string;   // büyük sayı
    alt: string;     // alttaki açıklama
    renk: string;
    onPress: () => void;
};

type Props = {
    kutular: Kutu[];
};

// Ana ekrandaki üç özet kutusu (30 gün, hediye fikri, kalan bütçe)
const OzetKutulari = ({kutular}: Props) => {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);

    return (
        <View style={homeStyles.statRow}>
            {kutular.map((kutu) => (
                <Pressable key={kutu.etiket} style={homeStyles.statWrapper} onPress={kutu.onPress}>
                    <View style={homeStyles.statBox}>
                        <Text style={homeStyles.statLabel}>{kutu.etiket}</Text>
                        <Text style={[homeStyles.statValue, {color: kutu.renk}]} numberOfLines={1} adjustsFontSizeToFit>
                            {kutu.deger}
                        </Text>
                        <Text style={homeStyles.statSub} numberOfLines={1}>{kutu.alt}</Text>
                    </View>
                </Pressable>
            ))}
        </View>
    )
}
export default OzetKutulari
