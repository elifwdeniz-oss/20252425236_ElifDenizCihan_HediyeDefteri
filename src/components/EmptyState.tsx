import {View, Text} from 'react-native'
import React, {ReactNode} from 'react'
import {LinearGradient} from "expo-linear-gradient";
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import Ionicons from "@react-native-vector-icons/ionicons";

type Props = {
    ikon: string;
    baslik: string;
    aciklama: string;
    children?: ReactNode; // altına buton eklenebilir
};

const EmptyState = ({ikon, baslik, aciklama, children}: Props) => {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);
    return (
        <View style={homeStyles.emptyContainer}>
            <LinearGradient colors={colors.gradients.empty} style={homeStyles.emptyIconContainer}>
                <Ionicons name={ikon as any} size={64} color={colors.textMuted}/>
            </LinearGradient>
            <Text style={homeStyles.emptyText}>{baslik}</Text>
            <Text style={homeStyles.emptySubtext}>{aciklama}</Text>
            {children && <View style={homeStyles.emptyButtons}>{children}</View>}
        </View>
    )
}
export default EmptyState
