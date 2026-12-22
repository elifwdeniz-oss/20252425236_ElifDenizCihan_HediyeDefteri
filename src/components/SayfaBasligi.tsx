import {View, Text, Pressable} from 'react-native'
import React, {ReactNode} from 'react'
import {router} from "expo-router";
import useTheme from "@/hooks/useTheme";
import {createFormStyles} from "@/styles/form.styles";
import Ionicons from "@react-native-vector-icons/ionicons";

type Props = {
    baslik: string;
    children?: ReactNode; // sağ tarafa buton koymak için (verilmezse başlık yazılır)
};

// Detay ve form ekranlarının üst çubuğu: solda "Geri", sağda başlık veya buton
const SayfaBasligi = ({baslik, children}: Props) => {
    const {colors} = useTheme();
    const formStyles = createFormStyles(colors);

    return (
        <View style={formStyles.topBar}>
            <Pressable style={formStyles.backButton} onPress={() => router.back()}>
                <Ionicons name="chevron-back" size={16} color={colors.text}/>
                <Text style={formStyles.backButtonText}>Geri</Text>
            </Pressable>
            {children ?? <Text style={formStyles.topBarTitle} numberOfLines={1}>{baslik}</Text>}
        </View>
    )
}
export default SayfaBasligi
