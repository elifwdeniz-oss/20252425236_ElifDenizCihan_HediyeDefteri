import {ColorScheme} from "@/hooks/useTheme";
import {StyleSheet} from "react-native";

// Liste ekranlarının (Yaklaşanlar, Kişiler, İstek Listesi) ortak stilleri
export const createHomeStyles = (colors: ColorScheme) => {
    const styles = StyleSheet.create({
        container: {
            flex: 1,
        },
        safeArea: {
            flex: 1,
        },
        loadingContainer: {
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
        },
        loadingText: {
            marginTop: 20,
            fontSize: 18,
            fontWeight: "500",
            color: colors.text,
        },
        header: {
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            paddingHorizontal: 20,
            paddingTop: 20,
            paddingBottom: 14,
        },
        titleContainer: {
            flexDirection: "row",
            alignItems: "center",
        },
        iconContainer: {
            width: 56,
            height: 56,
            borderRadius: 16,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 16,
        },
        titleTextContainer: {
            flex: 1,
        },
        title: {
            fontFamily: "serif",
            fontSize: 28,
            fontWeight: "700",
            color: colors.text,
        },
        subtitle: {
            fontSize: 13,
            fontWeight: "500",
            color: colors.textMuted,
            marginTop: 2,
        },
        // Arama kutusu ve filtreler
        searchSection: {
            paddingHorizontal: 16,
            paddingBottom: 6,
            gap: 12,
        },
        searchWrapper: {
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            borderWidth: 1,
            borderRadius: 18,
            paddingHorizontal: 14,
            backgroundColor: colors.surface,
            borderColor: colors.border,
        },
        searchInput: {
            flex: 1,
            paddingVertical: 11,
            fontSize: 15,
            color: colors.text,
        },
        list: {
            flex: 1,
        },
        listContent: {
            paddingHorizontal: 16,
            paddingBottom: 120,
        },
        // Kart (gün, kişi, hediye kartları ortak)
        cardWrapper: {
            marginVertical: 5,
        },
        card: {
            flexDirection: "row",
            alignItems: "center",
            padding: 15,
            borderRadius: 18,
            gap: 14,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.surface,
        },
        cardHighlight: {
            borderWidth: 2,
            borderColor: colors.warning,
        },
        cardSuccess: {
            borderColor: "rgba(42,111,82,0.45)",
        },
        cardBody: {
            flex: 1,
            gap: 3,
        },
        cardTitle: {
            fontFamily: "serif",
            fontSize: 16,
            fontWeight: "700",
            color: colors.text,
        },
        cardText: {
            fontSize: 12,
            fontWeight: "500",
            color: colors.textMuted,
        },
        cardBadge: {
            fontSize: 13,
            fontWeight: "700",
            marginTop: 2,
        },
        cardPrice: {
            fontSize: 17,
            fontWeight: "800",
            color: colors.primary,
        },
        // Avatar (kişinin baş harfi)
        avatar: {
            justifyContent: "center",
            alignItems: "center",
            borderWidth: 1,
            borderColor: "rgba(184,146,90,0.5)",
            backgroundColor: "rgba(110,31,46,0.12)",
        },
        avatarText: {
            fontWeight: "700",
            color: colors.primary,
        },
        // Geri sayım kutusu
        countdownBox: {
            width: 64,
            height: 64,
            borderRadius: 16,
            justifyContent: "center",
            alignItems: "center",
        },
        countdownNumber: {
            fontSize: 22,
            fontWeight: "800",
            color: "#ffffff",
        },
        countdownLabel: {
            fontSize: 11,
            fontWeight: "600",
            color: "#ffffff",
        },
        // Bilgi bandı (örn. "Bu hafta 2 özel gün var")
        infoBanner: {
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            padding: 14,
            borderRadius: 16,
            marginTop: 16,
        },
        infoBannerText: {
            flex: 1,
            color: "#ffffff",
            fontSize: 15,
            fontWeight: "700",
        },
        // Ana ekran: başlık (uygulama adı + tarih + Ekle + tema)
        welcomeHeader: {
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            paddingHorizontal: 20,
            paddingTop: 20,
            paddingBottom: 14,
        },
        welcomeTitle: {
            fontFamily: "serif",
            fontSize: 30,
            fontWeight: "700",
            color: colors.text,
        },
        welcomeText: {
            fontSize: 14,
            fontWeight: "500",
            color: colors.textMuted,
            marginTop: 2,
        },
        addButton: {
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
            height: 38,
            paddingHorizontal: 14,
            borderRadius: 19,
            borderWidth: 1,
            borderColor: "rgba(184,146,90,0.45)",
        },
        addButtonText: {
            fontSize: 13,
            fontWeight: "700",
            color: "#f2eae1",
        },
        roundButton: {
            width: 38,
            height: 38,
            borderRadius: 19,
            justifyContent: "center",
            alignItems: "center",
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.surface,
        },
        // Ana ekran: sıradaki özel gün kartı (bordo)
        heroCard: {
            borderRadius: 22,
            padding: 20,
            borderWidth: 1,
            borderColor: "rgba(184,146,90,0.35)",
            marginTop: 4,
            shadowColor: "#4c1220",
            shadowOffset: {width: 0, height: 8},
            shadowOpacity: 0.3,
            shadowRadius: 14,
            elevation: 8,
        },
        heroTop: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 16,
            borderBottomWidth: 1,
            borderBottomColor: "rgba(184,146,90,0.4)",
        },
        heroLabel: {
            fontSize: 12,
            fontWeight: "700",
            letterSpacing: 2,
            color: "#e6cfa8",
        },
        heroDatePill: {
            paddingHorizontal: 12,
            paddingVertical: 5,
            borderRadius: 14,
            borderWidth: 1,
            borderColor: "rgba(184,146,90,0.4)",
            backgroundColor: "rgba(0,0,0,0.2)",
        },
        heroDate: {
            fontSize: 13,
            fontWeight: "700",
            color: "#ffffff",
        },
        heroBottom: {
            flexDirection: "row",
            alignItems: "flex-end",
            justifyContent: "space-between",
            paddingTop: 18,
        },
        heroName: {
            fontFamily: "serif",
            fontSize: 28,
            fontWeight: "700",
            color: "#f2eae1",
        },
        heroTitle: {
            fontFamily: "serif",
            fontSize: 24,
            fontStyle: "italic",
            color: "#d4af72",
        },
        heroCountdown: {
            alignItems: "flex-end",
        },
        heroNumber: {
            fontFamily: "serif",
            fontSize: 52,
            fontWeight: "700",
            color: "#ffffff",
            lineHeight: 58,
        },
        heroNumberLabel: {
            fontSize: 12,
            fontWeight: "600",
            color: "#d4af72",
        },
        // Ana ekran: özet kutuları
        statRow: {
            flexDirection: "row",
            gap: 10,
            marginTop: 16,
        },
        statWrapper: {
            flex: 1,
        },
        statBox: {
            alignItems: "center",
            paddingVertical: 14,
            paddingHorizontal: 6,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.surface,
            gap: 2,
        },
        statLabel: {
            fontSize: 11,
            fontWeight: "700",
            letterSpacing: 1,
            color: colors.textMuted,
            marginBottom: 6,
        },
        statValue: {
            fontFamily: "serif",
            fontSize: 24,
            fontWeight: "700",
        },
        statSub: {
            fontSize: 12,
            color: colors.textMuted,
        },
        // Ana ekran: "Hedef fiyata düştü" kartı
        dealCard: {
            flexDirection: "row",
            alignItems: "center",
            gap: 14,
            paddingVertical: 16,
            paddingHorizontal: 18,
            marginTop: 16,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: "rgba(47,122,90,0.3)",
            backgroundColor: "rgba(47,122,90,0.12)",
        },
        dealDot: {
            width: 10,
            height: 10,
            borderRadius: 5,
            backgroundColor: colors.success,
        },
        dealBody: {
            flex: 1,
            gap: 3,
        },
        dealTitle: {
            fontSize: 12,
            fontWeight: "800",
            letterSpacing: 1.5,
            color: colors.success,
        },
        dealText: {
            fontSize: 15,
            fontWeight: "600",
            color: colors.text,
        },
        // Bölüm başlığı + bağlantı
        sectionRow: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 26,
            marginBottom: 12,
        },
        sectionRowTitle: {
            fontSize: 13,
            fontWeight: "700",
            letterSpacing: 1.5,
            color: colors.textMuted,
        },
        sectionRowLink: {
            fontSize: 14,
            fontWeight: "600",
            color: colors.primary,
        },
        // Tek kart içinde alt alta satırlar (sonraki özel günler, takvim)
        listRow: {
            flexDirection: "row",
            alignItems: "center",
            gap: 14,
            paddingVertical: 13,
            paddingHorizontal: 14,
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderLeftWidth: 1,
            borderRightWidth: 1,
            borderBottomWidth: 1,
        },
        listRowFirst: {
            borderTopWidth: 1,
            borderTopLeftRadius: 18,
            borderTopRightRadius: 18,
        },
        listRowLast: {
            borderBottomLeftRadius: 18,
            borderBottomRightRadius: 18,
        },
        initials: {
            width: 44,
            height: 44,
            borderRadius: 22,
            justifyContent: "center",
            alignItems: "center",
            borderWidth: 1,
            borderColor: colors.accent,
        },
        initialsText: {
            fontSize: 14,
            fontWeight: "700",
            color: colors.primary,
        },
        rowName: {
            fontFamily: "serif",
            fontSize: 16,
            fontWeight: "700",
            color: colors.text,
        },
        rowDays: {
            fontSize: 13,
            fontWeight: "700",
            color: colors.warning,
        },
        rowDaysSoon: {
            color: colors.primary,
        },
        // Liste ara başlığı ("Tüm yaklaşanlar", ay adları)
        listTitle: {
            fontSize: 20,
            fontWeight: "800",
            color: colors.text,
            marginTop: 24,
            marginBottom: 4,
        },
        monthHeader: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 18,
            marginBottom: 8,
        },
        monthTitle: {
            fontFamily: "serif",
            fontSize: 17,
            fontWeight: "700",
            color: colors.text,
        },
        monthCount: {
            fontFamily: "sans-serif",
            fontSize: 12,
            fontWeight: "400",
            color: colors.textMuted,
        },
        // Takvim: tarih kutusu
        dateBox: {
            width: 46,
            height: 46,
            borderRadius: 12,
            justifyContent: "center",
            alignItems: "center",
            borderWidth: 1,
            borderColor: "rgba(184,146,90,0.5)",
            backgroundColor: colors.bg,
        },
        dateBoxMonth: {
            fontSize: 9,
            fontWeight: "800",
            color: colors.primary,
        },
        dateBoxDay: {
            fontFamily: "serif",
            fontSize: 17,
            fontWeight: "700",
            color: colors.text,
        },
        // Kişi kartı / İstek kartı
        nameRow: {
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
        },
        relationTag: {
            paddingHorizontal: 8,
            paddingVertical: 2,
            borderRadius: 10,
            backgroundColor: colors.bg,
        },
        relationTagText: {
            fontSize: 10,
            fontWeight: "700",
            color: colors.primary,
        },
        wishCard: {
            padding: 15,
            borderRadius: 18,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.surface,
        },
        wishTop: {
            flexDirection: "row",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 8,
        },
        wishBottom: {
            flexDirection: "row",
            alignItems: "baseline",
            justifyContent: "space-between",
            marginTop: 12,
        },
        wishPrice: {
            fontFamily: "serif",
            fontSize: 19,
            fontWeight: "700",
            color: colors.text,
        },
        badge: {
            paddingHorizontal: 9,
            paddingVertical: 3,
            borderRadius: 10,
        },
        badgeText: {
            fontSize: 10,
            fontWeight: "700",
        },
        smallPill: {
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
            height: 38,
            paddingHorizontal: 14,
            borderRadius: 19,
            borderWidth: 1,
            borderColor: "rgba(184,146,90,0.45)",
        },
        smallPillText: {
            fontSize: 13,
            fontWeight: "700",
            color: "#f2eae1",
        },
        // Sağ alttaki + butonu
        fab: {
            position: "absolute",
            right: 24,
            bottom: 24,
        },
        fabInner: {
            width: 60,
            height: 60,
            borderRadius: 30,
            justifyContent: "center",
            alignItems: "center",
            elevation: 8,
        },
        emptyContainer: {
            alignItems: "center",
            justifyContent: "center",
            paddingVertical: 60,
        },
        emptyIconContainer: {
            width: 120,
            height: 120,
            borderRadius: 60,
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 24,
        },
        emptyText: {
            fontSize: 22,
            fontWeight: "700",
            marginBottom: 8,
            color: colors.text,
        },
        emptySubtext: {
            fontSize: 16,
            textAlign: "center",
            paddingHorizontal: 30,
            lineHeight: 24,
            color: colors.textMuted,
        },
        emptyButtons: {
            alignSelf: "stretch",
            gap: 12,
            marginTop: 24,
            paddingHorizontal: 20,
        },
    });

    return styles;
};
