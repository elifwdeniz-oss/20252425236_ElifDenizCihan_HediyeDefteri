import {Text, StatusBar, FlatList, Alert, View, Pressable} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {router} from "expo-router";
import {LinearGradient} from "expo-linear-gradient";
import {useMutation, useQuery} from "convex/react";
import Ionicons from "@react-native-vector-icons/ionicons";
import {api} from "../../../convex/_generated/api";
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import KarsilamaBasligi from "@/components/KarsilamaBasligi";
import EnYakinKarti from "@/components/EnYakinKarti";
import OzetKutulari from "@/components/OzetKutulari";
import GunKarti from "@/components/GunKarti";
import EmptyState from "@/components/EmptyState";
import LoadingScreen from "@/components/LoadingScreen";
import Buton from "@/components/Buton";
import {isoTarih, paraYaz, simdiYazi} from "@/utils/tarih";
import {yaklasanlariHesapla} from "@/utils/yaklasanlar";

// Ana ekran: sıradaki özel gün, kısa özet ve sonraki özel günler
export default function Index() {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);

    const gunler = useQuery(api.ozelGunler.getYaklasanlar);
    const istekler = useQuery(api.hediyeler.getIstekler);
    const butce = useQuery(api.ayarlar.getButceOzeti, {yil: String(new Date().getFullYear())});
    const ornekVeriEkle = useMutation(api.ornekVeri.ornekVeriEkle);

    if (gunler === undefined || istekler === undefined || butce === undefined) return <LoadingScreen/>;

    const yaklasanlar = yaklasanlariHesapla(gunler);
    const enYakin = yaklasanlar.length > 0 ? yaklasanlar[0] : null;
    const digerleri = yaklasanlar.slice(1);

    const buAy = yaklasanlar.filter((item) => item.kalan <= 30).length;
    const kalanButce = butce.butce - butce.harcanan;
    // Hedef fiyatına düşen ilk ürün (getIstekler bunları en başa koyar)
    const firsat = istekler.find((h) => h.hedefFiyat != undefined && h.fiyat <= h.hedefFiyat);

    const handleOrnekVeri = async () => {
        try {
            await ornekVeriEkle({bugun: isoTarih(new Date()), simdi: simdiYazi()});
        } catch (error) {
            console.log("Örnek veri hatası", error);
            Alert.alert("HATA", "Örnek veriler eklenemedi!");
        }
    };

    // Listenin üst kısmı: bordo kart + özet kutuları + fırsat kartı + bölüm başlığı
    const ustKisim = enYakin ? (
        <View>
            <EnYakinKarti
                gun={enYakin.gun}
                kalan={enYakin.kalan}
                sonraki={enYakin.sonraki}
                onPress={() => router.push(`/kisi/${enYakin.gun.kisiId}`)}
            />

            <OzetKutulari
                kutular={[
                    {
                        etiket: "30 GÜN", deger: String(buAy), alt: "özel gün",
                        renk: colors.primary, onPress: () => router.push("/takvim"),
                    },
                    {
                        etiket: "HEDİYE FİKRİ", deger: String(istekler.length), alt: "fikir",
                        renk: colors.text, onPress: () => router.push("/istekler"),
                    },
                    {
                        etiket: "KALAN BÜTÇE", deger: paraYaz(kalanButce), alt: `/ ${paraYaz(butce.butce)}`,
                        renk: kalanButce < 0 ? colors.danger : colors.success, onPress: () => router.push("/settings"),
                    },
                ]}
            />

            {firsat && (
                <Pressable style={homeStyles.dealCard} onPress={() => router.push(`/hediye/${firsat._id}`)}>
                    <View style={homeStyles.dealDot}/>
                    <View style={homeStyles.dealBody}>
                        <Text style={homeStyles.dealTitle}>HEDEF FİYATA DÜŞTÜ!</Text>
                        <Text style={homeStyles.dealText}>
                            {firsat.ad} artık hedef fiyatında ({paraYaz(firsat.fiyat)}).
                        </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={colors.success}/>
                </Pressable>
            )}

            {digerleri.length > 0 && (
                <View style={homeStyles.sectionRow}>
                    <Text style={homeStyles.sectionRowTitle}>SONRAKİ ÖZEL GÜNLER</Text>
                    <Pressable onPress={() => router.push("/takvim")}>
                        <Text style={homeStyles.sectionRowLink}>Takvimi Gör</Text>
                    </Pressable>
                </View>
            )}
        </View>
    ) : undefined;

    return (
        <LinearGradient colors={colors.gradients.background} style={homeStyles.container}>
            <StatusBar barStyle={colors.statusBarStyle}/>
            <SafeAreaView style={homeStyles.safeArea}>
                <KarsilamaBasligi/>

                <FlatList
                    data={digerleri}
                    keyExtractor={(item) => item.gun._id}
                    renderItem={({item, index}) => (
                        <GunKarti
                            gun={item.gun}
                            kalan={item.kalan}
                            sonraki={item.sonraki}
                            ilk={index == 0}
                            son={index == digerleri.length - 1}
                            onPress={() => router.push(`/kisi/${item.gun.kisiId}`)}
                        />
                    )}
                    ListHeaderComponent={ustKisim}
                    ListEmptyComponent={
                        enYakin ? undefined : (
                            <EmptyState
                                ikon="gift-outline"
                                baslik="Henüz özel gün yok"
                                aciklama="Sevdiklerini ve özel günlerini ekleyerek başla."
                            >
                                <Buton yazi="Kişi Ekle" ikon="person-add" onPress={() => router.push("/kisi-ekle")}/>
                                <Buton
                                    yazi="Örnek Verileri Yükle"
                                    ikon="sparkles"
                                    renkler={colors.gradients.accent}
                                    onPress={handleOrnekVeri}
                                />
                            </EmptyState>
                        )
                    }
                    style={homeStyles.list}
                    contentContainerStyle={homeStyles.listContent}
                    showsVerticalScrollIndicator={false}
                />
            </SafeAreaView>
        </LinearGradient>
    );
}
