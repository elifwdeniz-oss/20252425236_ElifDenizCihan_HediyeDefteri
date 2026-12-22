import {View, Text, ScrollView, Pressable, Alert, StatusBar} from 'react-native'
import React from 'react'
import {SafeAreaView} from "react-native-safe-area-context";
import {router, useLocalSearchParams} from "expo-router";
import {LinearGradient} from "expo-linear-gradient";
import {useMutation, useQuery} from "convex/react";
import Ionicons from "@react-native-vector-icons/ionicons";
import {api} from "../../../convex/_generated/api";
import {Doc, Id} from "../../../convex/_generated/dataModel";
import useTheme from "@/hooks/useTheme";
import {createFormStyles} from "@/styles/form.styles";
import SayfaBasligi from "@/components/SayfaBasligi";
import BordoButon from "@/components/BordoButon";
import Avatar from "@/components/Avatar";
import OneriKarti from "@/components/OneriKarti";
import LoadingScreen from "@/components/LoadingScreen";
import {HEDIYE_DURUMLARI} from "@/constants/secenekler";
import {girecegiYas, kalanGun, kalanYazi, paraYaz, simdiYazi, sonrakiTarih, tarihGoster} from "@/utils/tarih";
import {hediyeOner, Oneri} from "@/utils/oneri";

// Kişi detayı: profil, özel günler, hediye önerileri ve hediyeler
const KisiDetay = () => {
    const {colors} = useTheme();
    const formStyles = createFormStyles(colors);

    const {id} = useLocalSearchParams<{ id: string }>();
    const kisiId = id as Id<"kisiler">;

    const kisi = useQuery(api.kisiler.getKisi, {id: kisiId});
    const gunler = useQuery(api.ozelGunler.getKisiGunleri, {kisiId});
    const hediyeler = useQuery(api.hediyeler.getKisiHediyeleri, {kisiId});
    const kisiSil = useMutation(api.kisiler.kisiSil);
    const gunSil = useMutation(api.ozelGunler.gunSil);
    const hediyeEkle = useMutation(api.hediyeler.hediyeEkle);

    if (kisi === undefined || gunler === undefined || hediyeler === undefined) return <LoadingScreen/>;
    if (kisi === null) return null; // kişi silindiyse

    const ilgiAlanlari = kisi.ilgiAlanlari ?? [];
    // Zaten listede olan hediyeler tekrar önerilmez
    const oneriler = hediyeOner(ilgiAlanlari, kisi.yakinlik, hediyeler.map((h) => h.ad));

    // Profil kartında gösterilecek en yakın özel gün
    let enYakin: { baslik: string; kalan: number } | null = null;
    for (const gun of gunler) {
        const sonraki = sonrakiTarih(gun.tarih, gun.herYil);
        if (sonraki && (enYakin == null || kalanGun(sonraki) < enYakin.kalan)) {
            enYakin = {baslik: gun.baslik, kalan: kalanGun(sonraki)};
        }
    }

    const handleOneriEkle = async (oneri: Oneri) => {
        try {
            await hediyeEkle({kisiId, ad: oneri.ad, fiyat: oneri.fiyat, durum: "fikir", tarih: simdiYazi()});
            Alert.alert("Eklendi 💡", `${oneri.ad} hediye fikirlerine eklendi.`);
        } catch (error) {
            console.log("Öneri ekleme hatası", error);
            Alert.alert("HATA", "Öneri eklenemedi!");
        }
    };

    const handleKisiSil = () => {
        Alert.alert("Kişiyi Sil", `${kisi.ad} ve tüm özel günleri, hediyeleri silinecek. Emin misiniz?`, [
            {text: "Hayır", style: "cancel"},
            {
                text: "Evet", style: "destructive", onPress: async () => {
                    try {
                        router.back();
                        await kisiSil({id: kisiId});
                    } catch (error) {
                        console.log("Silme hatası", error);
                        Alert.alert("HATA", "Kişi silinemedi!");
                    }
                }
            },
        ]);
    };

    const handleGunSil = (gun: Doc<"ozelGunler">) => {
        Alert.alert("Özel Günü Sil", `${gun.baslik} silinsin mi?`, [
            {text: "Hayır", style: "cancel"},
            {text: "Evet", style: "destructive", onPress: () => gunSil({id: gun._id})},
        ]);
    };

    // Durum etiketinin renkleri
    const etiketRenkleri = (durum: string) => {
        if (durum == "verildi") return {bg: "rgba(42,111,82,0.15)", yazi: colors.success};
        if (durum == "alindi") return {bg: "rgba(184,146,90,0.2)", yazi: colors.warning};
        return {bg: "rgba(110,31,46,0.13)", yazi: colors.primary};
    };

    return (
        <LinearGradient colors={colors.gradients.background} style={formStyles.container}>
            <StatusBar barStyle={colors.statusBarStyle}/>
            <SafeAreaView style={formStyles.safeArea}>
                <SayfaBasligi baslik={kisi.ad}>
                    <BordoButon
                        yazi="+ Hediye Ekle"
                        onPress={() => router.push({pathname: "/hediye-ekle", params: {kisiId}})}
                    />
                </SayfaBasligi>

                <ScrollView contentContainerStyle={formStyles.scrollContent} showsVerticalScrollIndicator={false}>
                    {/* Profil kartı */}
                    <View style={formStyles.section}>
                        <View style={formStyles.profileRow}>
                            <Avatar ad={kisi.ad} boyut={56}/>
                            <View style={formStyles.flex1}>
                                <Text style={formStyles.profileName}>{kisi.ad}</Text>
                                <View style={formStyles.profileMeta}>
                                    <View style={formStyles.relationTag}>
                                        <Text style={formStyles.relationTagText}>{kisi.yakinlik}</Text>
                                    </View>
                                    {enYakin && (
                                        <Text style={formStyles.mutedText}>
                                            {enYakin.baslik} · <Text style={{fontWeight: "800"}}>{enYakin.kalan}g</Text>
                                        </Text>
                                    )}
                                </View>
                            </View>
                        </View>

                        {(ilgiAlanlari.length > 0 || kisi.notlar != "") && (
                            <View style={[formStyles.cardDivider, {gap: 8}]}>
                                {ilgiAlanlari.length > 0 && (
                                    <View style={formStyles.chipsWrap}>
                                        {ilgiAlanlari.map((ilgi) => (
                                            <View key={ilgi} style={formStyles.tag}>
                                                <Text style={formStyles.tagText}>#{ilgi}</Text>
                                            </View>
                                        ))}
                                    </View>
                                )}
                                {kisi.notlar != "" && <Text style={formStyles.bodyText}>📝 {kisi.notlar}</Text>}
                            </View>
                        )}

                        <View style={[formStyles.cardDivider, formStyles.sectionHeader]}>
                            <Pressable onPress={() => router.push({pathname: "/kisi-ekle", params: {id: kisiId}})}>
                                <Text style={formStyles.sectionLink}>✎ Düzenle</Text>
                            </Pressable>
                            <Pressable onPress={handleKisiSil}>
                                <Text style={[formStyles.sectionLink, {color: colors.danger}]}>Kişiyi Sil</Text>
                            </Pressable>
                        </View>
                    </View>

                    {/* Özel günler */}
                    <View>
                        <View style={[formStyles.sectionHeader, {marginBottom: 8}]}>
                            <Text style={formStyles.sectionTitle}>Özel Günler</Text>
                            <Pressable onPress={() => router.push({pathname: "/gun-ekle", params: {kisiId}})}>
                                <Text style={formStyles.sectionLink}>+ Ekle</Text>
                            </Pressable>
                        </View>
                        <View style={formStyles.groupCard}>
                            {gunler.length == 0 && (
                                <View style={[formStyles.groupRow, formStyles.groupRowFirst]}>
                                    <Text style={formStyles.mutedText}>Henüz özel gün eklenmedi.</Text>
                                </View>
                            )}
                            {gunler.map((gun, index) => {
                                const sonraki = sonrakiTarih(gun.tarih, gun.herYil);
                                const yas = sonraki && gun.baslik == "Doğum günü" ? girecegiYas(gun.tarih, sonraki) : null;
                                return (
                                    <View key={gun._id} style={[formStyles.groupRow, index == 0 && formStyles.groupRowFirst]}>
                                        <View style={formStyles.rowBody}>
                                            <Text style={formStyles.rowTitle}>{gun.baslik}</Text>
                                            <Text style={formStyles.mutedText}>
                                                {tarihGoster(gun.tarih)}{yas != null ? ` · ${yas} yaşına giriyor` : ""}
                                            </Text>
                                        </View>
                                        <Text style={formStyles.rowRight}>
                                            {sonraki ? kalanYazi(kalanGun(sonraki)) : "Geçti"}
                                        </Text>
                                        <Pressable onPress={() => handleGunSil(gun)} hitSlop={10}>
                                            <Ionicons name="close" size={18} color={colors.textMuted}/>
                                        </Pressable>
                                    </View>
                                );
                            })}
                        </View>
                    </View>

                    {/* İlgi alanlarına göre hediye önerileri */}
                    <View>
                        <Text style={[formStyles.sectionTitle, {marginBottom: 8}]}>Hediye Önerileri</Text>
                        <View style={formStyles.groupCard}>
                            {ilgiAlanlari.length == 0 ? (
                                <Pressable
                                    style={[formStyles.groupRow, formStyles.groupRowFirst]}
                                    onPress={() => router.push({pathname: "/kisi-ekle", params: {id: kisiId}})}
                                >
                                    <Text style={formStyles.mutedText}>
                                        Öneri almak için ilgi alanı ekle. <Text style={formStyles.sectionLink}>Düzenle</Text>
                                    </Text>
                                </Pressable>
                            ) : oneriler.length == 0 ? (
                                <View style={[formStyles.groupRow, formStyles.groupRowFirst]}>
                                    <Text style={formStyles.mutedText}>Bu ilgi alanları için yeni öneri kalmadı.</Text>
                                </View>
                            ) : (
                                oneriler.map((oneri, index) => (
                                    <OneriKarti
                                        key={oneri.ad}
                                        oneri={oneri}
                                        ilk={index == 0}
                                        onEkle={() => handleOneriEkle(oneri)}
                                    />
                                ))
                            )}
                        </View>
                    </View>

                    {/* Hediyeler: Fikir / Alındı / Verildi grupları */}
                    {hediyeler.length == 0 && <Text style={formStyles.mutedText}>Henüz hediye eklenmedi.</Text>}
                    {HEDIYE_DURUMLARI.map((durum) => {
                        const grup = hediyeler.filter((h) => h.durum == durum.deger);
                        if (grup.length == 0) return null;
                        const renk = etiketRenkleri(durum.deger);
                        return (
                            <View key={durum.deger}>
                                <Text style={[formStyles.sectionTitle, {marginBottom: 8}]}>
                                    {durum.ad} ({grup.length})
                                </Text>
                                <View style={formStyles.groupCard}>
                                    {grup.map((hediye, index) => {
                                        const ulasti = hediye.durum == "fikir" && hediye.hedefFiyat != undefined
                                            && hediye.fiyat <= hediye.hedefFiyat;
                                        return (
                                            <Pressable
                                                key={hediye._id}
                                                style={[formStyles.groupRow, index == 0 && formStyles.groupRowFirst]}
                                                onPress={() => router.push(`/hediye/${hediye._id}`)}
                                            >
                                                <View style={formStyles.rowBody}>
                                                    <Text style={formStyles.rowTitle} numberOfLines={1}>{hediye.ad}</Text>
                                                    <View style={[formStyles.statusBadge, {backgroundColor: renk.bg}]}>
                                                        <Text style={[formStyles.statusBadgeText, {color: renk.yazi}]}>
                                                            {durum.ad}
                                                        </Text>
                                                    </View>
                                                </View>
                                                <Text style={[formStyles.rowRight, {color: ulasti ? colors.success : colors.textMuted}]}>
                                                    {paraYaz(hediye.fiyat)}
                                                </Text>
                                            </Pressable>
                                        );
                                    })}
                                </View>
                            </View>
                        );
                    })}
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    )
}
export default KisiDetay
