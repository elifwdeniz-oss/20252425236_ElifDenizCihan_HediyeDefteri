import {View, Text, Pressable} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import {HediyeDetay} from "@/types";
import {paraYaz} from "@/utils/tarih";

type Props = {
    hediye: HediyeDetay;
    onPress: () => void;
};

// İstekler ekranındaki kart: kimin için, hediye adı, fiyat ve hedef fiyat
const HediyeKart = ({hediye, onPress}: Props) => {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);

    const hedefVar = hediye.hedefFiyat != undefined;
    const hedefeUlasti = hedefVar && hediye.fiyat <= (hediye.hedefFiyat ?? 0);

    return (
        <Pressable style={homeStyles.cardWrapper} onPress={onPress}>
            <View style={[homeStyles.wishCard, hedefeUlasti && homeStyles.cardSuccess]}>
                <View style={homeStyles.wishTop}>
                    <View style={homeStyles.cardBody}>
                        <Text style={homeStyles.cardText}>
                            {hediye.kisiAd}{hediye.gunBaslik ? ` · ${hediye.gunBaslik}` : ""}
                        </Text>
                        <Text style={homeStyles.cardTitle} numberOfLines={1}>{hediye.ad}</Text>
                    </View>
                    {hedefeUlasti ? (
                        <View style={[homeStyles.badge, {backgroundColor: "rgba(42,111,82,0.15)"}]}>
                            <Text style={[homeStyles.badgeText, {color: colors.success}]}>Hedef Fiyatta</Text>
                        </View>
                    ) : (
                        <View style={[homeStyles.badge, {backgroundColor: colors.bg}]}>
                            <Text style={[homeStyles.badgeText, {color: colors.primary}]}>
                                {hedefVar ? "Takipte" : "Fikir"}
                            </Text>
                        </View>
                    )}
                </View>

                <View style={homeStyles.wishBottom}>
                    <Text style={[homeStyles.wishPrice, hedefeUlasti && {color: colors.success}]}>
                        {paraYaz(hediye.fiyat)}
                    </Text>
                    {hedefVar && (
                        <Text style={homeStyles.cardText}>
                            Hedef: <Text style={{fontWeight: "800"}}>{paraYaz(hediye.hedefFiyat ?? 0)}</Text>
                        </Text>
                    )}
                </View>
            </View>
        </Pressable>
    )
}
export default HediyeKart
