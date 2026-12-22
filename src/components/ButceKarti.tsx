import {View, Text, TextInput, Pressable, Alert} from 'react-native'
import React, {useState} from 'react'
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import {LinearGradient} from "expo-linear-gradient";
import {useMutation, useQuery} from "convex/react";
import {api} from "../../convex/_generated/api";
import {paraYaz} from "@/utils/tarih";

// Yıllık hediye bütçesi: doluluk çubuğu, harcanan / kalan ve bütçe değiştirme
const ButceKarti = () => {
    const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);

    const yil = String(new Date().getFullYear());
    const ozet = useQuery(api.ayarlar.getButceOzeti, {yil});
    const butceGuncelle = useMutation(api.ayarlar.butceGuncelle);
    const [yeniButce, setYeniButce] = useState("");

    if (!ozet) return null;

    const asildi = ozet.harcanan > ozet.butce;
    const kalan = ozet.butce - ozet.harcanan;
    const yuzde = ozet.butce > 0 ? Math.min(Math.round((ozet.harcanan / ozet.butce) * 100), 100) : 0;

    const handleButceKaydet = async () => {
        const tutar = Number(yeniButce);
        if (!tutar || tutar <= 0) {
            Alert.alert("HATA", "Geçerli bir tutar yazın.");
            return;
        }
        try {
            await butceGuncelle({tutar});
            setYeniButce("");
        } catch (error) {
            console.log("Bütçe kaydetme hatası", error);
            Alert.alert("HATA", "Bütçe kaydedilemedi!");
        }
    };

    return (
        <View style={settingsStyles.section}>
            <View style={settingsStyles.budgetHeader}>
                <Text style={[settingsStyles.sectionTitle, {marginBottom: 0}]}>{yil} Yıllık Bütçe</Text>
                <Text style={[settingsStyles.budgetPercent, asildi && {color: colors.danger}]}>%{yuzde}</Text>
            </View>

            <View style={settingsStyles.progressBar}>
                <LinearGradient
                    colors={asildi ? colors.gradients.danger : colors.gradients.primary}
                    style={[settingsStyles.progressFill, {width: `${yuzde}%`}]}
                />
            </View>

            <View style={settingsStyles.budgetSummary}>
                <Text style={settingsStyles.budgetSummaryText}>
                    Harcanan: <Text style={settingsStyles.budgetSummaryBold}>{paraYaz(ozet.harcanan)}</Text>
                </Text>
                <Text style={settingsStyles.budgetSummaryText}>
                    Kalan: <Text style={[settingsStyles.budgetSummaryBold, {color: asildi ? colors.danger : colors.success}]}>
                        {paraYaz(kalan)}
                    </Text>
                </Text>
            </View>
            {asildi && (
                <Text style={[settingsStyles.budgetStatus, {color: colors.danger}]}>
                    ⚠️ Bütçeyi {paraYaz(-kalan)} aştın!
                </Text>
            )}

            {/* Bütçeyi değiştir */}
            <View style={[settingsStyles.budgetInputRow, settingsStyles.budgetDivider]}>
                <TextInput
                    style={settingsStyles.input}
                    placeholder={`Şu an: ${paraYaz(ozet.butce)}`}
                    placeholderTextColor={colors.textMuted}
                    keyboardType="number-pad"
                    value={yeniButce}
                    onChangeText={setYeniButce}
                />
                <Pressable onPress={handleButceKaydet}>
                    <LinearGradient colors={colors.gradients.primary} style={[settingsStyles.smallButton, {flex: 1}]}>
                        <Text style={settingsStyles.smallButtonText}>Güncelle</Text>
                    </LinearGradient>
                </Pressable>
            </View>
        </View>
    )
}
export default ButceKarti
