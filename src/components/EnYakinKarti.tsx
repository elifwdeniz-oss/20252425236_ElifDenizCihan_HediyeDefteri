import {View, Text, Pressable} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import {LinearGradient} from "expo-linear-gradient";
import {YaklasanGun} from "@/types";
import {isoTarih, tarihGoster} from "@/utils/tarih";
import {tamlayanEki} from "@/utils/yazi";

type Props = {
    gun: YaklasanGun;
    kalan: number;
    sonraki: Date;
    onPress: () => void;
};

// Ana ekranın en üstündeki bordo kart: sıradaki özel gün
const EnYakinKarti = ({gun, kalan, sonraki, onPress}: Props) => {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);

    return (
        <Pressable onPress={onPress}>
            <LinearGradient
                colors={colors.gradients.primary}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 1}}
                style={homeStyles.heroCard}
            >
                <View style={homeStyles.heroTop}>
                    <Text style={homeStyles.heroLabel}>SIRADAKİ ÖZEL GÜN</Text>
                    <View style={homeStyles.heroDatePill}>
                        <Text style={homeStyles.heroDate}>{tarihGoster(isoTarih(sonraki))}</Text>
                    </View>
                </View>

                <View style={homeStyles.heroBottom}>
                    <View style={{flex: 1}}>
                        <Text style={homeStyles.heroName}>{tamlayanEki(gun.kisiAd)}</Text>
                        <Text style={homeStyles.heroTitle}>{gun.baslik}</Text>
                    </View>
                    <View style={homeStyles.heroCountdown}>
                        <Text style={homeStyles.heroNumber}>{kalan == 0 ? "🎉" : kalan}</Text>
                        <Text style={homeStyles.heroNumberLabel}>
                            {kalan == 0 ? "Bugün!" : kalan == 1 ? "Yarın" : "Gün Kaldı"}
                        </Text>
                    </View>
                </View>
            </LinearGradient>
        </Pressable>
    )
}
export default EnYakinKarti
