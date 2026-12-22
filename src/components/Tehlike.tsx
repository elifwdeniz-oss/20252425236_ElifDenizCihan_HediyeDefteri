import {View, Text, Pressable, Alert} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import {api} from "../../convex/_generated/api";
import {useMutation} from "convex/react";
import {LinearGradient} from "expo-linear-gradient";
import Ionicons from "@react-native-vector-icons/ionicons";

const Tehlike = () => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    const tumVerileriSil = useMutation(api.ayarlar.tumVerileriSil);

    const handleReset = async () => {
        Alert.alert(
            "Uygulamayı Sıfırla",
            "⚠️ Tüm kişiler, özel günler ve hediyeler kalıcı olarak silinecek! Bu işlem geri alınamaz!",
            [
                {text: "İptal", style: "cancel"},
                {
                    text: "Hepsini Sil",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            const sonuc = await tumVerileriSil();
                            Alert.alert("Uygulama Sıfırlandı", `${sonuc.deleteCount} kayıt silindi.`);
                        } catch (e) {
                            console.log("Sıfırlama hatası", e);
                            Alert.alert("Sıfırlama Hatası", "Veriler silinirken hata oluştu");
                        }
                    }
                }
            ]
        )
    }

    return (
        <View style={settingsStyles.section}>
            <Text style={settingsStyles.sectionTitleDanger}>Tehlike</Text>
            <Pressable style={[settingsStyles.actionButton, {borderBottomWidth: 0}]} onPress={handleReset}>
                <View style={settingsStyles.actionLeft}>
                    <LinearGradient colors={colors.gradients.danger} style={settingsStyles.actionIcon}>
                        <Ionicons name="trash" size={18} color="#fff"/>
                    </LinearGradient>
                    <Text style={settingsStyles.actionTextDanger}>Uygulamayı Sıfırla</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textMuted}/>
            </Pressable>
        </View>
    )
}
export default Tehlike
