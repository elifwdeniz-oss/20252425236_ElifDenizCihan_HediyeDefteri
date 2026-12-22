import {View, Text, Pressable} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createFormStyles} from "@/styles/form.styles";
import Ionicons from "@react-native-vector-icons/ionicons";

type Props = {
    secenekler: { ad: string; ikon: string }[];
    seciliListe: string[];
    onDegistir: (yeniListe: string[]) => void;
};

// Birden fazla seçim yapılabilen butonlar (ilgi alanları için)
const CokluSecim = ({secenekler, seciliListe, onDegistir}: Props) => {
    const {colors} = useTheme();
    const formStyles = createFormStyles(colors);

    const handleSec = (ad: string) => {
        if (seciliListe.includes(ad)) {
            onDegistir(seciliListe.filter((s) => s != ad)); // seçiliyse çıkar
        } else {
            onDegistir([...seciliListe, ad]); // değilse ekle
        }
    };

    return (
        <View style={formStyles.chipsWrap}>
            {secenekler.map((secenek) => {
                const secili = seciliListe.includes(secenek.ad);
                return (
                    <Pressable
                        key={secenek.ad}
                        style={[formStyles.chip, formStyles.chipWithIcon, secili && formStyles.chipSelected]}
                        onPress={() => handleSec(secenek.ad)}
                    >
                        <Ionicons
                            name={secenek.ikon as any}
                            size={14}
                            color={secili ? colors.bg : colors.primary}
                        />
                        <Text style={[formStyles.chipText, secili && formStyles.chipTextSelected]}>
                            {secenek.ad}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    )
}
export default CokluSecim
