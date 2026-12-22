import {Text, Pressable} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createFormStyles} from "@/styles/form.styles";
import {LinearGradient} from "expo-linear-gradient";
import Ionicons from "@react-native-vector-icons/ionicons";

type Props = {
    yazi: string;
    onPress: () => void;
    ikon?: string;
    renkler?: [string, string]; // verilmezse ana renk kullanılır
    disabled?: boolean;
};

// Uygulamadaki bütün büyük butonlar
const Buton = ({yazi, onPress, ikon, renkler, disabled = false}: Props) => {
    const {colors} = useTheme();
    const formStyles = createFormStyles(colors);

    return (
        <Pressable onPress={onPress} disabled={disabled} style={[formStyles.flex1, disabled && {opacity: 0.5}]}>
            <LinearGradient colors={renkler ?? colors.gradients.primary} style={formStyles.button}>
                {ikon && <Ionicons name={ikon as any} size={17} color="#f2eae1"/>}
                <Text style={formStyles.buttonText}>{yazi}</Text>
            </LinearGradient>
        </Pressable>
    )
}
export default Buton
