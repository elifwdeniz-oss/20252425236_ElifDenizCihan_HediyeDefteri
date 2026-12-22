import {View, Text, Pressable} from 'react-native'
import React from 'react'
import {router} from "expo-router";
import {LinearGradient} from "expo-linear-gradient";
import Ionicons from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import {bugunYazi} from "@/utils/tarih";

// Ana ekranın üst kısmı: uygulama adı, bugünün tarihi, Ekle ve tema butonları
const KarsilamaBasligi = () => {
    const {colors, isDarkMode, toggleDarkMode} = useTheme();
    const homeStyles = createHomeStyles(colors);

    return (
        <View style={homeStyles.welcomeHeader}>
            <View style={{flex: 1}}>
                <Text style={homeStyles.welcomeTitle}>Hediye Defteri</Text>
                <Text style={homeStyles.welcomeText}>{bugunYazi()}</Text>
            </View>

            <Pressable onPress={() => router.push("/kisi-ekle")}>
                <LinearGradient colors={colors.gradients.primary} style={homeStyles.addButton}>
                    <Ionicons name="add" size={16} color="#f2eae1"/>
                    <Text style={homeStyles.addButtonText}>Ekle</Text>
                </LinearGradient>
            </Pressable>

            <Pressable style={homeStyles.roundButton} onPress={toggleDarkMode}>
                <Ionicons name={isDarkMode ? "sunny-outline" : "moon-outline"} size={18} color={colors.warning}/>
            </Pressable>
        </View>
    )
}
export default KarsilamaBasligi
