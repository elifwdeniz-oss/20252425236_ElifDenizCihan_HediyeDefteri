import {Text, StatusBar, SectionList, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {router} from "expo-router";
import {LinearGradient} from "expo-linear-gradient";
import {useQuery} from "convex/react";
import {api} from "../../../convex/_generated/api";
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import Header from "@/components/Header";
import GunKarti from "@/components/GunKarti";
import EmptyState from "@/components/EmptyState";
import LoadingScreen from "@/components/LoadingScreen";
import {AYLAR} from "@/utils/tarih";
import {YaklasanItem, yaklasanlariHesapla} from "@/utils/yaklasanlar";

// Takvim: önümüzdeki 12 ayın özel günleri, ay ay gruplanmış
const Takvim = () => {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);

    const gunler = useQuery(api.ozelGunler.getYaklasanlar);

    if (gunler === undefined) return <LoadingScreen/>;

    // Sıralı listeyi "Ocak 2027" gibi ay bölümlerine ayır
    const bolumler: { title: string; data: YaklasanItem[] }[] = [];
    for (const item of yaklasanlariHesapla(gunler)) {
        const baslik = `${AYLAR[item.sonraki.getMonth()]} ${item.sonraki.getFullYear()}`;
        const sonBolum = bolumler[bolumler.length - 1];
        if (sonBolum && sonBolum.title == baslik) {
            sonBolum.data.push(item);
        } else {
            bolumler.push({title: baslik, data: [item]});
        }
    }

    return (
        <LinearGradient colors={colors.gradients.background} style={homeStyles.container}>
            <StatusBar barStyle={colors.statusBarStyle}/>
            <SafeAreaView style={homeStyles.safeArea}>
                <Header baslik="Takvim" altBaslik="Bütün özel günler ay ay gruplandı"/>

                <SectionList
                    sections={bolumler}
                    keyExtractor={(item) => item.gun._id}
                    renderSectionHeader={({section}) => (
                        <View style={homeStyles.monthHeader}>
                            <Text style={homeStyles.monthTitle}>
                                {section.title}{" "}
                                <Text style={homeStyles.monthCount}>– {section.data.length} özel gün</Text>
                            </Text>
                        </View>
                    )}
                    renderItem={({item, index, section}) => (
                        <GunKarti
                            gun={item.gun}
                            kalan={item.kalan}
                            sonraki={item.sonraki}
                            ilk={index == 0}
                            son={index == section.data.length - 1}
                            takvim
                            onPress={() => router.push(`/kisi/${item.gun.kisiId}`)}
                        />
                    )}
                    ListEmptyComponent={
                        <EmptyState
                            ikon="calendar-outline"
                            baslik="Takvim boş"
                            aciklama="Kişilere özel gün ekledikçe burada ay ay görünecek."
                        />
                    }
                    stickySectionHeadersEnabled={false}
                    style={homeStyles.list}
                    contentContainerStyle={homeStyles.listContent}
                    showsVerticalScrollIndicator={false}
                />
            </SafeAreaView>
        </LinearGradient>
    );
};
export default Takvim;
