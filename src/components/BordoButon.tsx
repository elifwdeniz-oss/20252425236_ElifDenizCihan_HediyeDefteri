import {Text, Pressable} from 'react-native'
import React from 'react'
import {LinearGradient} from "expo-linear-gradient";
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";

type Props = { yazi: string; onPress: () => void };

// Başlıklardaki küçük bordo hap buton ("+ Ekle", "+ Hediye Ekle")
const BordoButon = ({yazi, onPress}: Props) => {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);

    return (
        <Pressable onPress={onPress}>
            <LinearGradient colors={colors.gradients.primary} style={homeStyles.smallPill}>
                <Text style={homeStyles.smallPillText}>{yazi}</Text>
            </LinearGradient>
        </Pressable>
    )
}
export default BordoButon
