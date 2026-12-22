import {View, Text, Pressable} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createFormStyles} from "@/styles/form.styles";
import {Oneri} from "@/utils/oneri";
import {paraYaz} from "@/utils/tarih";

type Props = {
    oneri: Oneri;
    ilk: boolean;   // kartın ilk satırı mı (üst çizgi olmasın)
    onEkle: () => void;
};

// Kişi detayındaki tek bir hediye önerisi satırı
const OneriKarti = ({oneri, ilk, onEkle}: Props) => {
    const {colors} = useTheme();
    const formStyles = createFormStyles(colors);

    return (
        <View style={[formStyles.groupRow, ilk && formStyles.groupRowFirst]}>
            <View style={formStyles.rowBody}>
                <Text style={formStyles.rowTitle} numberOfLines={1}>{oneri.ad}</Text>
                <Text style={formStyles.mutedText}>{oneri.ilgi} · ~{paraYaz(oneri.fiyat)}</Text>
            </View>
            <Pressable onPress={onEkle} hitSlop={8} style={formStyles.smallChipButton}>
                <Text style={formStyles.smallChipButtonText}>+ Fikir</Text>
            </Pressable>
        </View>
    )
}
export default OneriKarti
