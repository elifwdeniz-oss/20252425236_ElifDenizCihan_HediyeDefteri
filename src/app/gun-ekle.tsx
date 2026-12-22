import {View, Text, TextInput, ScrollView, Switch, Alert, StatusBar} from 'react-native'
import React, {useState} from 'react'
import {SafeAreaView} from "react-native-safe-area-context";
import {router, useLocalSearchParams} from "expo-router";
import {LinearGradient} from "expo-linear-gradient";
import {useMutation} from "convex/react";
import {api} from "../../convex/_generated/api";
import {Id} from "../../convex/_generated/dataModel";
import useTheme from "@/hooks/useTheme";
import {createFormStyles} from "@/styles/form.styles";
import SayfaBasligi from "@/components/SayfaBasligi";
import SecimCipleri from "@/components/SecimCipleri";
import Buton from "@/components/Buton";
import {GUN_BASLIKLARI} from "@/constants/secenekler";
import {formdanTarih} from "@/utils/tarih";

const BASLIK_SECENEKLERI = GUN_BASLIKLARI.map((b) => ({deger: b, ad: b}));

// Bir kişiye özel gün ekleme formu
const GunEkle = () => {
    const {colors} = useTheme();
    const formStyles = createFormStyles(colors);

    const {kisiId} = useLocalSearchParams<{ kisiId: string }>();
    const gunEkle = useMutation(api.ozelGunler.gunEkle);

    const [baslik, setBaslik] = useState(GUN_BASLIKLARI[0]);
    const [ozelBaslik, setOzelBaslik] = useState(""); // "Diğer" seçilince
    const [tarihYazi, setTarihYazi] = useState("");
    const [herYil, setHerYil] = useState(true);
    const [hata, setHata] = useState("");

    const handleKaydet = async () => {
        const sonBaslik = baslik == "Diğer" ? ozelBaslik.trim() : baslik;
        if (sonBaslik == "") {
            setHata("Özel günün adını yazın.");
            return;
        }
        const tarih = formdanTarih(tarihYazi);
        if (!tarih) {
            setHata("Tarihi GG.AA.YYYY şeklinde yazın (örn. 14.02.2024).");
            return;
        }
        try {
            await gunEkle({kisiId: kisiId as Id<"kisiler">, baslik: sonBaslik, tarih, herYil});
            router.back();
        } catch (error) {
            console.log("Özel gün ekleme hatası", error);
            Alert.alert("HATA", "Özel gün eklenemedi!");
        }
    };

    return (
        <LinearGradient colors={colors.gradients.background} style={formStyles.container}>
            <StatusBar barStyle={colors.statusBarStyle}/>
            <SafeAreaView style={formStyles.safeArea}>
                <SayfaBasligi baslik="Özel Gün Ekle"/>

                <ScrollView contentContainerStyle={formStyles.scrollContent} keyboardShouldPersistTaps="handled">
                    <View>
                        <Text style={formStyles.label}>Ne günü?</Text>
                        <SecimCipleri secenekler={BASLIK_SECENEKLERI} secili={baslik} onSec={setBaslik}/>
                    </View>

                    {baslik == "Diğer" && (
                        <TextInput
                            style={formStyles.input}
                            placeholder="Örn. İlk tanıştığımız gün"
                            placeholderTextColor={colors.textMuted}
                            value={ozelBaslik}
                            onChangeText={setOzelBaslik}
                        />
                    )}

                    <View>
                        <Text style={formStyles.label}>Tarih</Text>
                        <TextInput
                            style={formStyles.input}
                            placeholder="GG.AA.YYYY"
                            placeholderTextColor={colors.textMuted}
                            keyboardType="numbers-and-punctuation"
                            value={tarihYazi}
                            onChangeText={(yazi) => {
                                setTarihYazi(yazi);
                                setHata("");
                            }}
                        />
                    </View>

                    <LinearGradient colors={colors.gradients.surface} style={formStyles.section}>
                        <View style={formStyles.switchRow}>
                            <View style={formStyles.flex1}>
                                <Text style={formStyles.rowTitle}>Her yıl tekrar etsin</Text>
                                <Text style={formStyles.mutedText}>Doğum günü ve yıldönümleri için açık bırakın.</Text>
                            </View>
                            <Switch
                                value={herYil}
                                onValueChange={setHerYil}
                                thumbColor={"#fff"}
                                trackColor={{false: colors.border, true: colors.primary}}
                            />
                        </View>
                    </LinearGradient>

                    {hata != "" && <Text style={formStyles.errorText}>{hata}</Text>}

                    <View style={formStyles.buttonRow}>
                        <Buton yazi="İptal" renkler={colors.gradients.muted} onPress={() => router.back()}/>
                        <Buton yazi="Deftere Kaydet" ikon="checkmark" onPress={handleKaydet}/>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    )
}
export default GunEkle
