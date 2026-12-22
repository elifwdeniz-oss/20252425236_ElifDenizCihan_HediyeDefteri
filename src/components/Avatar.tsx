import {View, Text} from 'react-native'
import React from 'react'
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";
import {basHarfler} from "@/utils/yazi";

type Props = { ad: string; boyut: number };

// Kişinin baş harfleri, altın çerçeveli yuvarlak içinde ("Batuhan Kaya" -> BK)
const Avatar = ({ad, boyut}: Props) => {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);

    return (
        <View style={[homeStyles.avatar, {width: boyut, height: boyut, borderRadius: boyut / 2}]}>
            <Text style={[homeStyles.avatarText, {fontSize: boyut / 3.2}, boyut > 50 && {fontFamily: "serif"}]}>
                {basHarfler(ad || "?")}
            </Text>
        </View>
    )
}
export default Avatar
