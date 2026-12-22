import {View, Text, ScrollView, StatusBar} from 'react-native'
import React from 'react'
import {SafeAreaView} from "react-native-safe-area-context";
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import {LinearGradient} from "expo-linear-gradient";
import ButceKarti from "@/components/ButceKarti";
import KisiHarcamalari from "@/components/KisiHarcamalari";
import Istatistikler from "@/components/Istatistikler";
import Tercihler from "@/components/Tercihler";
import Tehlike from "@/components/Tehlike";

const Settings = () => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    return (
        <LinearGradient colors={colors.gradients.background} style={settingsStyles.container}>
            <StatusBar barStyle={colors.statusBarStyle}/>
            <SafeAreaView style={settingsStyles.safeArea}>
                {/* Başlık */}
                <View style={settingsStyles.header}>
                    <Text style={settingsStyles.title}>Ayarlar</Text>
                    <Text style={settingsStyles.subtitle}>Yıllık bütçe ve defter tercihleri</Text>
                </View>

                <ScrollView
                    style={settingsStyles.scrollView}
                    contentContainerStyle={settingsStyles.content}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Bütçe ve kişi bazlı harcama */}
                    <ButceKarti/>
                    <KisiHarcamalari/>
                    {/* Özet */}
                    <Istatistikler/>
                    {/* Tercihler */}
                    <Tercihler/>
                    {/* Tehlike */}
                    <Tehlike/>
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    )
}
export default Settings
