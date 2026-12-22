import React from 'react'
import {Tabs} from "expo-router";
import Ionicons from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";

const TabsLayout = () => {
    const {colors} = useTheme();
    return (
        <Tabs screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.textMuted,
            tabBarStyle: {
                backgroundColor: colors.surface,
                borderTopColor: colors.border,
                borderTopWidth: 1,
                height: 90,
                paddingBottom: 30,
                paddingTop: 10,
            },
            tabBarLabelStyle: {
                fontSize: 12,
                fontWeight: "600",
            },
        }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Ana Sayfa",
                    tabBarIcon: ({color, size}) => (
                        <Ionicons name="home" size={size} color={color}/>
                    )
                }}
            />
            <Tabs.Screen
                name="takvim"
                options={{
                    title: "Takvim",
                    tabBarIcon: ({color, size}) => (
                        <Ionicons name="calendar" size={size} color={color}/>
                    )
                }}
            />
            <Tabs.Screen
                name="kisiler"
                options={{
                    title: "Kişiler",
                    tabBarIcon: ({color, size}) => (
                        <Ionicons name="people" size={size} color={color}/>
                    )
                }}
            />
            <Tabs.Screen
                name="istekler"
                options={{
                    title: "İstekler",
                    tabBarIcon: ({color, size}) => (
                        <Ionicons name="pricetags" size={size} color={color}/>
                    )
                }}
            />
            <Tabs.Screen
                name="settings"
                options={{
                    title: "Ayarlar",
                    tabBarIcon: ({color, size}) => (
                        <Ionicons name="settings" size={size} color={color}/>
                    )
                }}
            />
        </Tabs>
    )
}
export default TabsLayout
