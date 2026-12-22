import {View, Text} from 'react-native'
import React, {ReactNode} from 'react'
import useTheme from "@/hooks/useTheme";
import {createHomeStyles} from "@/styles/home.styles";

type Props = {
    baslik: string;
    altBaslik: string;
    children?: ReactNode; // sağ tarafa buton vb. eklemek için
};

// Sekme ekranlarının üst başlığı (serif başlık + açıklama)
const Header = ({baslik, altBaslik, children}: Props) => {
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);

    return (
        <View style={homeStyles.header}>
            <View style={homeStyles.titleTextContainer}>
                <Text style={homeStyles.title}>{baslik}</Text>
                <Text style={homeStyles.subtitle}>{altBaslik}</Text>
            </View>
            {children}
        </View>
    )
}
export default Header
