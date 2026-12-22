import {View, Text} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createFormStyles} from "@/styles/form.styles";
import {FiyatKaydi} from "@/types";

const GRAFIK_YUKSEKLIK = 110;

type Props = { kayitlar: FiyatKaydi[]; hedef: number | undefined };

// Son 6 fiyatı sütun grafik olarak gösterir.
// Kesikli çizgi hedef fiyattır; hedefin altındaki sütunlar yeşil olur.
const FiyatGrafigi = ({kayitlar, hedef}: Props) => {
    const {colors} = useTheme();
    const formStyles = createFormStyles(colors);

    const sonKayitlar = kayitlar.slice(-6);
    if (sonKayitlar.length == 0) {
        return <Text style={formStyles.mutedText}>Henüz fiyat kaydı yok.</Text>;
    }
    const enYuksek = Math.max(...sonKayitlar.map((k) => k.fiyat), hedef ?? 0);

    return (
        <View style={formStyles.chart}>
            {/* Hedef fiyat çizgisi (değer etiketi ve tarih yazısı için alttan 20px pay) */}
            {hedef != undefined && (
                <View style={[formStyles.chartTarget, {bottom: 20 + (hedef / enYuksek) * GRAFIK_YUKSEKLIK}]}/>
            )}
            {sonKayitlar.map((kayit) => {
                const ulasti = hedef != undefined && kayit.fiyat <= hedef;
                return (
                    <View key={kayit._id} style={formStyles.chartColumn}>
                        <Text style={formStyles.chartValue}>{Math.round(kayit.fiyat)}</Text>
                        <View
                            style={[
                                formStyles.chartBar,
                                {
                                    height: (kayit.fiyat / enYuksek) * GRAFIK_YUKSEKLIK,
                                    backgroundColor: ulasti ? colors.success : colors.primary,
                                },
                            ]}
                        />
                        <Text style={formStyles.chartLabel}>
                            {kayit.tarih.slice(8, 10)}.{kayit.tarih.slice(5, 7)}
                        </Text>
                    </View>
                );
            })}
        </View>
    )
}
export default FiyatGrafigi
