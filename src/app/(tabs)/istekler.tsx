import {StatusBar, FlatList} from "react-native";
import React from "react";
import {SafeAreaView} from "react-native-safe-area-context";
import {router} from "expo-router";
import {LinearGradient} from "expo-linear-gradient";
import {useQuery} from "convex/react";
import {api} from "../../../convex/_generated/api";
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import Header from "@/components/Header";
import HediyeKart from "@/components/HediyeKart";
import EmptyState from "@/components/EmptyState";
import LoadingScreen from "@/components/LoadingScreen";

// İstek listesi: henüz alınmamış hediyeler ve fiyat takibi
const Istekler = () => {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);
    const istekler = useQuery(api.hediyeler.getIstekler);

    if (istekler === undefined) return <LoadingScreen/>;

    return (
        <LinearGradient colors={colors.gradients.background} style={homeStyles.container}>
            <StatusBar barStyle={colors.statusBarStyle}/>
            <SafeAreaView style={homeStyles.safeArea}>
                <Header baslik="İstekler" altBaslik="Hedef fiyata ulaşanlar en üstte"/>

                <FlatList
                    data={istekler}
                    keyExtractor={(item) => item._id}
                    renderItem={({item}) => (
                        <HediyeKart hediye={item} onPress={() => router.push(`/hediye/${item._id}`)}/>
                    )}
                    ListEmptyComponent={
                        <EmptyState
                            ikon="bag-outline"
                            baslik="İstek listesi boş"
                            aciklama="Bir kişinin sayfasından hediye fikri eklediğinde burada görünür."
                        />
                    }
                    style={homeStyles.list}
                    contentContainerStyle={homeStyles.listContent}
                />
            </SafeAreaView>
        </LinearGradient>
    )
}
export default Istekler
