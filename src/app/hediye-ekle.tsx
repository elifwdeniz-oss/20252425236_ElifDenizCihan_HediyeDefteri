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
import Buton from "@/components/Buton";
import {HediyeDurum, HEDIYE_DURUMLARI} from "@/constants/secenekler";
import {simdiYazi, tarihGoster} from "@/utils/tarih";

const DURUM_SECENEKLERI = HEDIYE_DURUMLARI.map((d) => ({deger: d.deger, ad: d.ad}));

// Hem yeni hediye ekleme hem düzenleme formu (id gelirse düzenleme)
const HediyeEkle = () => {
    const {colors} = useTheme();
    const formStyles = createFormStyles(colors);

    const params = useLocalSearchParams<{ kisiId?: string; id?: string }>();
    const duzenleme = params.id != undefined;

    const mevcutHediye = useQuery(api.hediyeler.getHediye, duzenleme ? {id: params.id as Id<"hediyeler">} : "skip");
    // Kişi: eklerken parametreden, düzenlerken hediyeden gelir
    const kisiId = (params.kisiId ?? mevcutHediye?.kisiId) as Id<"kisiler"> | undefined;
    const gunler = useQuery(api.ozelGunler.getKisiGunleri, kisiId ? {kisiId} : "skip");
    const kisiHediyeleri = useQuery(api.hediyeler.getKisiHediyeleri, kisiId ? {kisiId} : "skip");

    const hediyeEkle = useMutation(api.hediyeler.hediyeEkle);
    const hediyeGuncelle = useMutation(api.hediyeler.hediyeGuncelle);

    const [ad, setAd] = useState("");
    const [fiyat, setFiyat] = useState("");
    const [hedefFiyat, setHedefFiyat] = useState("");
    const [link, setLink] = useState("");
    const [durum, setDurum] = useState<HediyeDurum>("fikir");
    const [gunId, setGunId] = useState("yok");
    const [hata, setHata] = useState("");

    // Düzenleme modunda formu doldur
    useEffect(() => {
        if (mevcutHediye) {
            setAd(mevcutHediye.ad);
            setFiyat(String(mevcutHediye.fiyat));
            setHedefFiyat(mevcutHediye.hedefFiyat != undefined ? String(mevcutHediye.hedefFiyat) : "");
            setLink(mevcutHediye.link ?? "");
            setDurum(mevcutHediye.durum);
            setGunId(mevcutHediye.ozelGunId ?? "yok");
        }
    }, [mevcutHediye]);

    const gunSecenekleri = [
        {deger: "yok", ad: "Belirli gün yok"},
        ...(gunler ?? []).map((g) => ({deger: g._id as string, ad: g.baslik})),
    ];

    const kaydet = async (bilgiler: {
        ad: string; fiyat: number; hedefFiyat?: number; link?: string;
        durum: HediyeDurum; ozelGunId?: Id<"ozelGunler">;
    }) => {
        try {
            if (duzenleme) {
                await hediyeGuncelle({id: params.id as Id<"hediyeler">, ...bilgiler, tarih: simdiYazi()});
            } else if (kisiId) {
                await hediyeEkle({kisiId, ...bilgiler, tarih: simdiYazi()});
            }
            router.back();
        } catch (error) {
            console.log("Hediye kaydetme hatası", error);
            Alert.alert("HATA", "Hediye kaydedilemedi!");
        }
    };

    const handleKaydet = () => {
        if (ad.trim() == "") {
            setHata("Hediye adı boş olamaz.");
            return;
        }
        const fiyatSayi = Number(fiyat.replace(",", ".") || "0");
        const hedefSayi = hedefFiyat.trim() == "" ? undefined : Number(hedefFiyat.replace(",", "."));
        if (isNaN(fiyatSayi) || fiyatSayi < 0 || (hedefSayi != undefined && (isNaN(hedefSayi) || hedefSayi <= 0))) {
            setHata("Fiyatları sayı olarak yazın.");
            return;
        }

        const bilgiler = {
            ad: ad.trim(),
            fiyat: fiyatSayi,
            hedefFiyat: hedefSayi,
            link: link.trim() == "" ? undefined : link.trim(),
            durum,
            ozelGunId: gunId == "yok" ? undefined : (gunId as Id<"ozelGunler">),
        };

        // Bu hediye bu kişiye daha önce verildi mi? (sadece yeni eklerken)
        const aranan = bilgiler.ad.toLocaleLowerCase("tr");
        const onceki = (kisiHediyeleri ?? []).find(
            (h) => h.durum == "verildi" && h.ad.trim().toLocaleLowerCase("tr") == aranan
        );
        if (!duzenleme && onceki) {
            const neZaman = onceki.alinmaTarihi ? tarihGoster(onceki.alinmaTarihi) : "daha önce";
            Alert.alert(
                "Bunu zaten vermiştin! 🙈",
                `"${bilgiler.ad}" hediyesini ${neZaman} tarihinde vermiştin. Yine de eklensin mi?`,
                [
                    {text: "Vazgeç", style: "cancel"},
                    {text: "Yine de ekle", onPress: () => kaydet(bilgiler)},
                ]
            );
            return;
        }
        kaydet(bilgiler);
    };

    return (
        <LinearGradient colors={colors.gradients.background} style={formStyles.container}>
            <StatusBar barStyle={colors.statusBarStyle}/>
            <SafeAreaView style={formStyles.safeArea}>
                <SayfaBasligi baslik={duzenleme ? "Hediyeyi Düzenle" : "Hediye Ekle"}/>

                <ScrollView contentContainerStyle={formStyles.scrollContent} keyboardShouldPersistTaps="handled">
                    <View>
                        <Text style={formStyles.label}>Hediye</Text>
                        <TextInput
                            style={formStyles.input}
                            placeholder="Örn. Kablosuz kulaklık"
                            placeholderTextColor={colors.textMuted}
                            value={ad}
                            onChangeText={(yazi) => {
                                setAd(yazi);
                                setHata("");
                            }}
                        />
                    </View>

                    <View style={formStyles.inputRow}>
                        <View style={formStyles.flex1}>
                            <Text style={formStyles.label}>Fiyat (TL)</Text>
                            <TextInput
                                style={formStyles.input}
                                placeholder="650"
                                placeholderTextColor={colors.textMuted}
                                keyboardType="decimal-pad"
                                value={fiyat}
                                onChangeText={setFiyat}
                            />
                        </View>
                        <View style={formStyles.flex1}>
                            <Text style={formStyles.label}>Hedef fiyat</Text>
                            <TextInput
                                style={formStyles.input}
                                placeholder="İsteğe bağlı"
                                placeholderTextColor={colors.textMuted}
                                keyboardType="decimal-pad"
                                value={hedefFiyat}
                                onChangeText={setHedefFiyat}
                            />
                        </View>
                    </View>

                    <View>
                        <Text style={formStyles.label}>Mağaza linki (isteğe bağlı)</Text>
                        <TextInput
                            style={formStyles.input}
                            placeholder="https://www.trendyol.com/..."
                            placeholderTextColor={colors.textMuted}
                            autoCapitalize="none"
                            keyboardType="url"
                            value={link}
                            onChangeText={setLink}
                        />
                    </View>

                    <View>
                        <Text style={formStyles.label}>Hangi gün için?</Text>
                        <SecimCipleri secenekler={gunSecenekleri} secili={gunId} onSec={setGunId}/>
                    </View>

                    <View>
                        <Text style={formStyles.label}>Durum</Text>
                        <SecimCipleri
                            secenekler={DURUM_SECENEKLERI}
                            secili={durum}
                            onSec={(deger) => setDurum(deger as HediyeDurum)}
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
export default HediyeEkle
