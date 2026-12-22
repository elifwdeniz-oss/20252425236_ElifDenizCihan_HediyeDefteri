import {View, Text, Switch} from 'react-native'
import React from 'react'
import {LinearGradient} from "expo-linear-gradient";
import useTheme from "@/hooks/useTheme";
import {createSettingsStyles} from "@/styles/settings.styles";
import Ionicons from "@react-native-vector-icons/ionicons";

const Tercihler = () => {
    const {colors, isDarkMode, toggleDarkMode} = useTheme();
    const settingsStyles = createSettingsStyles(colors);

    return (
        <View style={settingsStyles.section}>
            <Text style={settingsStyles.sectionTitle}>Tercihler</Text>

            {/* Karanlık Mod */}
            <View style={[settingsStyles.settingItem, {borderBottomWidth: 0}]}>
                <View style={settingsStyles.settingLeft}>
                    <LinearGradient colors={colors.gradients.primary} style={settingsStyles.settingIcon}>
                        <Ionicons name="moon" size={18} color="#f2eae1"/>
                    </LinearGradient>
                    <View>
                        <Text style={settingsStyles.settingText}>Koyu Şarap Teması</Text>
                        <Text style={settingsStyles.settingSub}>Açık tema: Sıcak Parşömen</Text>
                    </View>
                </View>
                <Switch
                    value={isDarkMode}
                    onValueChange={toggleDarkMode}
                    thumbColor={"#fff"}
                    trackColor={{false: colors.border, true: "#6e1f2e"}}
                />
            </View>
        </View>
    )
}
export default Tercihler
