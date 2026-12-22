import {Text, Pressable, ScrollView} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createFormStyles} from "@/styles/form.styles";

type Props = {
    secenekler: { deger: string; ad: string }[];
    secili: string;
    onSec: (deger: string) => void;
};

// Yakınlık, durum, özel gün gibi seçimler için yatay butonlar
const SecimCipleri = ({secenekler, secili, onSec}: Props) => {
    const {colors} = useTheme();
    const formStyles = createFormStyles(colors);

    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={formStyles.chips}>
            {secenekler.map((secenek) => (
                <Pressable
                    key={secenek.deger}
                    style={[formStyles.chip, secili == secenek.deger && formStyles.chipSelected]}
                    onPress={() => onSec(secenek.deger)}
                >
                    <Text style={[formStyles.chipText, secili == secenek.deger && formStyles.chipTextSelected]}>
                        {secenek.ad}
                    </Text>
                </Pressable>
            ))}
        </ScrollView>
    )
}
export default SecimCipleri
