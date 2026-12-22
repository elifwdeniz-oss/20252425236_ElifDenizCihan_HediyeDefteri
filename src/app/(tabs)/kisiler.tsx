import {View, TextInput, StatusBar, FlatList} from "react-native";
import React, {useState} from "react";
import {SafeAreaView} from "react-native-safe-area-context";
import {router} from "expo-router";
import {LinearGradient} from "expo-linear-gradient";
import {useQuery} from "convex/react";
import Ionicons from "@react-native-vector-icons/ionicons";
import {api} from "../../../convex/_generated/api";
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import Header from "@/components/Header";
import KisiKart from "@/components/KisiKart";
import EmptyState from "@/components/EmptyState";
import LoadingScreen from "@/components/LoadingScreen";
import SecimCipleri from "@/components/SecimCipleri";
import BordoButon from "@/components/BordoButon";
import {YAKINLIKLAR} from "@/constants/secenekler";

const FILTRELER = [{deger: "hepsi", ad: "Tümü"}, ...YAKINLIKLAR.map((y) => ({deger: y, ad: y}))];

const Kisiler = () => {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);

    const kisiler = useQuery(api.kisiler.getKisiler);
    const [arama, setArama] = useState("");
    const [filtre, setFiltre] = useState("hepsi");

    if (kisiler === undefined) return <LoadingScreen/>;

    // Arama ve yakınlık filtresi
    const aranan = arama.trim().toLocaleLowerCase("tr");
    const gosterilenler = kisiler.filter((kisi) =>
        kisi.ad.toLocaleLowerCase("tr").includes(aranan) && (filtre == "hepsi" || kisi.yakinlik == filtre)
    );

    return (
        <LinearGradient colors={colors.gradients.background} style={homeStyles.container}>
            <StatusBar barStyle={colors.statusBarStyle}/>
            <SafeAreaView style={homeStyles.safeArea}>
                <Header baslik="Kişiler" altBaslik={`${kisiler.length} kişi defterde kayıtlı`}>
                    <BordoButon yazi="+ Kişi" onPress={() => router.push("/kisi-ekle")}/>
                </Header>

                <View style={homeStyles.searchSection}>
                    <View style={homeStyles.searchWrapper}>
                        <Ionicons name="search" size={18} color={colors.textMuted}/>
                        <TextInput
                            style={homeStyles.searchInput}
                            placeholder="Kişi ara..."
                            placeholderTextColor={colors.textMuted}
                            value={arama}
                            onChangeText={setArama}
                        />
                    </View>
                    <SecimCipleri secenekler={FILTRELER} secili={filtre} onSec={setFiltre}/>
                </View>

                <FlatList
                    data={gosterilenler}
                    keyExtractor={(item) => item._id}
                    renderItem={({item}) => (
                        <KisiKart kisi={item} onPress={() => router.push(`/kisi/${item._id}`)}/>
                    )}
                    ListEmptyComponent={
                        <EmptyState
                            ikon="people-outline"
                            baslik="Kişi bulunamadı"
                            aciklama="Sağ üstteki + Kişi butonu ile sevdiklerini ekleyebilirsin."
                        />
                    }
                    style={homeStyles.list}
                    contentContainerStyle={homeStyles.listContent}
                />

            </SafeAreaView>
        </LinearGradient>
    )
}
export default Kisiler
