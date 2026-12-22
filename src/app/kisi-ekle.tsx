import {View, Text, TextInput, ScrollView, Alert, StatusBar} from 'react-native'
import React, {useEffect, useState} from 'react'
import {SafeAreaView} from "react-native-safe-area-context";
import {router, useLocalSearchParams} from "expo-router";
import {LinearGradient} from "expo-linear-gradient";
import {useMutation, useQuery} from "convex/react";
import {api} from "../../convex/_generated/api";
import {Id} from "../../convex/_generated/dataModel";
import useTheme from "@/hooks/useTheme";
import {createFormStyles} from "@/styles/form.styles";
import SayfaBasligi from "@/components/SayfaBasligi";
import SecimCipleri from "@/components/SecimCipleri";
import CokluSecim from "@/components/CokluSecim";
import Avatar from "@/components/Avatar";
import Buton from "@/components/Buton";
import {ILGI_ALANLARI, YAKINLIKLAR} from "@/constants/secenekler";
import {formdanTarih} from "@/utils/tarih";

const YAKINLIK_SECENEKLERI = YAKINLIKLAR.map((y) => ({deger: y, ad: y}));

// Hem yeni kişi ekleme hem düzenleme formu (id gelirse düzenleme)
const KisiEkle = () => {
    const {colors} = useTheme();
    const formStyles = createFormStyles(colors);

    const {id} = useLocalSearchParams<{ id?: string }>();
    const duzenleme = id != undefined;

    const mevcutKisi = useQuery(api.kisiler.getKisi, duzenleme ? {id: id as Id<"kisiler">} : "skip");
    const kisiEkle = useMutation(api.kisiler.kisiEkle);
    const kisiGuncelle = useMutation(api.kisiler.kisiGuncelle);

    const [ad, setAd] = useState("");
    const [yakinlik, setYakinlik] = useState(YAKINLIKLAR[1]);
    const [notlar, setNotlar] = useState("");
    const [ilgiAlanlari, setIlgiAlanlari] = useState<string[]>([]);
    const [dogumGunu, setDogumGunu] = useState(""); // GG.AA.YYYY (sadece eklerken)
    const [hata, setHata] = useState("");

    // Düzenleme modunda formu doldur
    useEffect(() => {
        if (mevcutKisi) {
            setAd(mevcutKisi.ad);
            setYakinlik(mevcutKisi.yakinlik);
            setNotlar(mevcutKisi.notlar);
            setIlgiAlanlari(mevcutKisi.ilgiAlanlari ?? []);
        }
    }, [mevcutKisi]);

    const handleKaydet = async () => {
        if (ad.trim() == "") {
            setHata("İsim boş olamaz.");
            return;
        }
        try {
            if (duzenleme) {
                await kisiGuncelle({
                    id: id as Id<"kisiler">,
                    ad: ad.trim(),
                    yakinlik,
                    notlar: notlar.trim(),
                    ilgiAlanlari,
                });
            } else {
                // Doğum günü isteğe bağlı; yazıldıysa doğru biçimde olmalı
                let tarih: string | undefined = undefined;
                if (dogumGunu.trim() != "") {
                    const donusen = formdanTarih(dogumGunu);
                    if (!donusen) {
                        setHata("Doğum gününü GG.AA.YYYY şeklinde yazın (örn. 25.12.2004).");
                        return;
                    }
                    tarih = donusen;
                }
                await kisiEkle({ad: ad.trim(), yakinlik, notlar: notlar.trim(), ilgiAlanlari, dogumGunu: tarih});
            }
            router.back();
        } catch (error) {
            console.log("Kişi kaydetme hatası", error);
            Alert.alert("HATA", "Kişi kaydedilemedi!");
        }
    };

    return (
        <LinearGradient colors={colors.gradients.background} style={formStyles.container}>
            <StatusBar barStyle={colors.statusBarStyle}/>
            <SafeAreaView style={formStyles.safeArea}>
                <SayfaBasligi baslik={duzenleme ? "Kişiyi Düzenle" : "Kişi Ekle"}/>

                <ScrollView contentContainerStyle={formStyles.scrollContent} keyboardShouldPersistTaps="handled">
                    <View style={formStyles.hero}>
                        <Avatar ad={ad || "?"} boyut={84}/>
                    </View>

                    <View>
                        <Text style={formStyles.label}>İsim</Text>
                        <TextInput
                            style={formStyles.input}
                            placeholder="Örn. Zeynep"
                            placeholderTextColor={colors.textMuted}
                            value={ad}
                            onChangeText={(yazi) => {
                                setAd(yazi);
                                setHata("");
                            }}
                        />
                    </View>

                    <View>
                        <Text style={formStyles.label}>Yakınlık</Text>
                        <SecimCipleri secenekler={YAKINLIK_SECENEKLERI} secili={yakinlik} onSec={setYakinlik}/>
                    </View>

                    {!duzenleme && (
                        <View>
                            <Text style={formStyles.label}>Doğum günü (isteğe bağlı)</Text>
                            <TextInput
                                style={formStyles.input}
                                placeholder="GG.AA.YYYY"
                                placeholderTextColor={colors.textMuted}
                                keyboardType="numbers-and-punctuation"
                                value={dogumGunu}
                                onChangeText={(yazi) => {
                                    setDogumGunu(yazi);
                                    setHata("");
                                }}
                            />
                        </View>
                    )}

                    <View>
                        <Text style={formStyles.label}>İlgi alanları (hediye önerileri buna göre gelir)</Text>
                        <CokluSecim
                            secenekler={ILGI_ALANLARI}
                            seciliListe={ilgiAlanlari}
                            onDegistir={setIlgiAlanlari}
                        />
                    </View>

                    <View>
                        <Text style={formStyles.label}>Notlar (renk, beden, istedikleri...)</Text>
                        <TextInput
                            style={[formStyles.input, formStyles.multilineInput]}
                            placeholder="En sevdiği renk yeşil, beden M..."
                            placeholderTextColor={colors.textMuted}
                            multiline
                            value={notlar}
                            onChangeText={setNotlar}
                        />
                    </View>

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
export default KisiEkle
