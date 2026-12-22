import {View, Text, TextInput, ScrollView, Alert, Linking, StatusBar, Pressable} from 'react-native'
import React, {useState} from 'react'
import {SafeAreaView} from "react-native-safe-area-context";
import {router, useLocalSearchParams} from "expo-router";
import {LinearGradient} from "expo-linear-gradient";
import {useMutation, useQuery} from "convex/react";
import {api} from "../../../convex/_generated/api";
import {Id} from "../../../convex/_generated/dataModel";
import useTheme from "@/hooks/useTheme";
import {createFormStyles} from "@/styles/form.styles";
import SayfaBasligi from "@/components/SayfaBasligi";
import FiyatGrafigi from "@/components/FiyatGrafigi";
import Ionicons from "@react-native-vector-icons/ionicons";
import LoadingScreen from "@/components/LoadingScreen";
import {HediyeDurum, HEDIYE_DURUMLARI} from "@/constants/secenekler";
import {paraYaz, simdiYazi, tarihGoster} from "@/utils/tarih";

// Hediye detayı: durum, fiyat takibi ve mağaza linki
const HediyeDetay = () => {
    const {colors} = useTheme();
    const formStyles = createFormStyles(colors);

    const {id} = useLocalSearchParams<{ id: string }>();
    const hediyeId = id as Id<"hediyeler">;

    const hediye = useQuery(api.hediyeler.getHediye, {id: hediyeId});
    const durumDegistir = useMutation(api.hediyeler.durumDegistir);
    const fiyatGuncelle = useMutation(api.hediyeler.fiyatGuncelle);
    const hediyeSil = useMutation(api.hediyeler.hediyeSil);
    const [yeniFiyat, setYeniFiyat] = useState("");

    if (hediye === undefined) return <LoadingScreen/>;
    if (hediye === null) return null; // hediye silindiyse

    const hedefeUlasti = hediye.hedefFiyat != undefined && hediye.fiyat <= hediye.hedefFiyat;
    const durumAdi = HEDIYE_DURUMLARI.find((d) => d.deger == hediye.durum)?.ad ?? "";

    const handleDurum = async (durum: string) => {
        try {
            await durumDegistir({id: hediyeId, durum: durum as HediyeDurum, tarih: simdiYazi()});
        } catch (error) {
            console.log("Durum hatası", error);
            Alert.alert("HATA", "Durum değiştirilemedi!");
        }
    };

    const handleFiyatGuncelle = async () => {
        const fiyat = Number(yeniFiyat.replace(",", "."));
        if (!fiyat || fiyat <= 0) {
            Alert.alert("HATA", "Geçerli bir fiyat yazın.");
            return;
        }
        try {
            await fiyatGuncelle({id: hediyeId, fiyat, tarih: simdiYazi()});
            setYeniFiyat("");
            // Fiyat hedefin altına yeni indiyse kutla
            if (!hedefeUlasti && hediye.hedefFiyat != undefined && fiyat <= hediye.hedefFiyat) {
                Alert.alert("Hedef fiyata ulaştı! 🎉", `${hediye.ad} artık ${paraYaz(fiyat)}. Tam alma zamanı!`);
            }
        } catch (error) {
            console.log("Fiyat güncelleme hatası", error);
            Alert.alert("HATA", "Fiyat güncellenemedi!");
        }
    };

    const handleMagazadaAc = async () => {
        if (!hediye.link) return;
        const url = hediye.link.startsWith("http") ? hediye.link : `https://${hediye.link}`;
        try {
            await Linking.openURL(url);
        } catch {
            Alert.alert("HATA", "Link açılamadı. Linkin doğru olduğundan emin olun.");
        }
    };

    const handleSil = () => {
        Alert.alert("Hediyeyi Sil", `${hediye.ad} silinsin mi?`, [
            {text: "Hayır", style: "cancel"},
            {
                text: "Evet", style: "destructive", onPress: async () => {
                    router.back();
                    await hediyeSil({id: hediyeId});
                }
            },
        ]);
    };

    return (
        <LinearGradient colors={colors.gradients.background} style={formStyles.container}>
            <StatusBar barStyle={colors.statusBarStyle}/>
            <SafeAreaView style={formStyles.safeArea}>
                <SayfaBasligi baslik="Hediye Detayı"/>

                <ScrollView
                    contentContainerStyle={formStyles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {hedefeUlasti && (
                        <View style={formStyles.successBanner}>
                            <View style={formStyles.successDot}/>
                            <Text style={formStyles.successText}>Tebrikler! Ürün hedef fiyatına ulaştı. 🎉</Text>
                        </View>
                    )}

                    {/* Ana kart: kimin için, ad, fiyat, durum, mağaza */}
                    <View style={formStyles.section}>
                        <View style={formStyles.sectionHeader}>
                            <Text style={[formStyles.sectionLink, {fontWeight: "600"}]}>
                                {hediye.kisiAd}{hediye.gunBaslik ? ` · ${hediye.gunBaslik}` : ""}
                            </Text>
                            <View style={formStyles.relationTag}>
                                <Text style={formStyles.relationTagText}>{durumAdi}</Text>
                            </View>
                        </View>

                        <Text style={formStyles.profileName}>{hediye.ad}</Text>

                        <View style={formStyles.inputRow}>
                            <Text style={[formStyles.heroPrice, hedefeUlasti && {color: colors.success}]}>
                                {paraYaz(hediye.fiyat)}
                            </Text>
                            {hediye.hedefFiyat != undefined && (
                                <Text style={formStyles.mutedText}>Hedef: {paraYaz(hediye.hedefFiyat)}</Text>
                            )}
                        </View>
                        {hediye.alinmaTarihi && (
                            <Text style={formStyles.mutedText}>Alınma: {tarihGoster(hediye.alinmaTarihi)}</Text>
                        )}

                        {/* Durum seçimi */}
                        <View style={formStyles.statusGrid}>
                            {HEDIYE_DURUMLARI.map((durum) => {
                                const secili = hediye.durum == durum.deger;
                                return (
                                    <Pressable
                                        key={durum.deger}
                                        style={[formStyles.statusOption, secili && formStyles.statusOptionSelected]}
                                        onPress={() => handleDurum(durum.deger)}
                                    >
                                        <Text style={[formStyles.statusOptionText, secili && formStyles.statusOptionTextSelected]}>
                                            {durum.ad}
                                        </Text>
                                    </Pressable>
                                );
                            })}
                        </View>

                        {hediye.link && (
                            <Pressable onPress={handleMagazadaAc}>
                                <LinearGradient colors={colors.gradients.accent} style={formStyles.goldButton}>
                                    <Text style={formStyles.goldButtonText}>Mağazada Aç</Text>
                                    <Ionicons name="open-outline" size={15} color="#2c1a1d"/>
                                </LinearGradient>
                            </Pressable>
                        )}
                    </View>

                    {/* Fiyat geçmişi grafiği */}
                    <View style={formStyles.section}>
                        <View style={formStyles.sectionHeader}>
                            <Text style={formStyles.sectionTitle}>Fiyat Geçmişi Grafiği</Text>
                            {hediye.hedefFiyat != undefined && <Text style={formStyles.chartLegend}>- - Hedef Fiyat</Text>}
                        </View>
                        <FiyatGrafigi kayitlar={hediye.fiyatGecmisi} hedef={hediye.hedefFiyat}/>
                        {hediye.hedefFiyat == undefined && (
                            <Text style={formStyles.mutedText}>Hedef fiyat yok. Düzenle'den ekleyebilirsin.</Text>
                        )}
                    </View>

                    {/* Fiyat güncelle */}
                    <View style={formStyles.section}>
                        <Text style={formStyles.sectionTitle}>Fiyat Güncelle</Text>
                        <View style={formStyles.inputRow}>
                            <TextInput
                                style={[formStyles.input, formStyles.flex1]}
                                placeholder="Yeni fiyat (TL)"
                                placeholderTextColor={colors.textMuted}
                                keyboardType="decimal-pad"
                                value={yeniFiyat}
                                onChangeText={setYeniFiyat}
                            />
                            <Pressable onPress={handleFiyatGuncelle}>
                                <LinearGradient colors={colors.gradients.primary} style={formStyles.pillButton}>
                                    <Text style={formStyles.pillButtonText}>Güncelle</Text>
                                </LinearGradient>
                            </Pressable>
                        </View>
                    </View>

                    <View style={[formStyles.sectionHeader, {paddingHorizontal: 4}]}>
                        <Pressable onPress={() => router.push({pathname: "/hediye-ekle", params: {id: hediyeId}})}>
                            <Text style={formStyles.sectionLink}>✎ Düzenle</Text>
                        </Pressable>
                        <Pressable onPress={handleSil}>
                            <Text style={[formStyles.sectionLink, {color: colors.danger}]}>Hediyeyi Sil</Text>
                        </Pressable>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    )
}
export default HediyeDetay
