import {ColorScheme} from "@/hooks/useTheme";
import {StyleSheet} from "react-native";

// Detay ve form ekranlarının (kişi, hediye, özel gün) ortak stilleri
export const createFormStyles = (colors: ColorScheme) => {
    const styles = StyleSheet.create({
        container: {
            flex: 1,
        },
        safeArea: {
            flex: 1,
        },
        // Geri butonlu sayfa başlığı
        topBar: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            paddingHorizontal: 16,
            paddingVertical: 10,
        },
        backButton: {
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
            height: 38,
            paddingHorizontal: 12,
            borderRadius: 19,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
        },
        backButtonText: {
            fontSize: 13,
            fontWeight: "600",
            color: colors.text,
        },
        topBarTitle: {
            fontSize: 13,
            fontWeight: "600",
            color: colors.textMuted,
        },
        pillButton: {
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
            height: 38,
            paddingHorizontal: 14,
            borderRadius: 19,
            borderWidth: 1,
            borderColor: "rgba(184,146,90,0.45)",
        },
        pillButtonText: {
            fontSize: 13,
            fontWeight: "700",
            color: "#f2eae1",
        },
        pageTitle: {
            fontFamily: "serif",
            fontSize: 26,
            fontWeight: "700",
            color: colors.text,
        },
        scrollContent: {
            paddingHorizontal: 16,
            paddingBottom: 60,
            gap: 14,
        },
        // Bölüm kartı
        section: {
            borderRadius: 18,
            padding: 18,
            gap: 12,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.surface,
        },
        sectionHeader: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
        },
        sectionTitle: {
            fontSize: 11,
            fontWeight: "700",
            letterSpacing: 1.5,
            textTransform: "uppercase",
            color: colors.textMuted,
        },
        sectionLink: {
            fontSize: 13,
            fontWeight: "700",
            color: colors.primary,
        },
        // Profil / üst bilgi alanı
        hero: {
            alignItems: "center",
            gap: 6,
            paddingVertical: 8,
        },
        heroTitle: {
            fontFamily: "serif",
            fontSize: 24,
            fontWeight: "700",
            textAlign: "center",
            color: colors.text,
        },
        heroSubtitle: {
            fontSize: 15,
            fontWeight: "500",
            textAlign: "center",
            color: colors.textMuted,
        },
        heroPrice: {
            fontFamily: "serif",
            fontSize: 30,
            fontWeight: "700",
            color: colors.text,
        },
        bodyText: {
            fontSize: 15,
            lineHeight: 22,
            color: colors.text,
        },
        mutedText: {
            fontSize: 12,
            color: colors.textMuted,
            marginTop: 1,
        },
        // Liste satırı (özel gün satırı vb.)
        row: {
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
        },
        rowIcon: {
            width: 40,
            height: 40,
            borderRadius: 12,
            justifyContent: "center",
            alignItems: "center",
        },
        rowBody: {
            flex: 1,
        },
        rowTitle: {
            fontSize: 15,
            fontWeight: "600",
            color: colors.text,
        },
        rowRight: {
            fontSize: 12,
            fontWeight: "700",
            color: colors.warning,
        },
        divider: {
            height: 1,
            backgroundColor: colors.border,
        },
        // Form alanları
        label: {
            fontSize: 11,
            fontWeight: "700",
            letterSpacing: 1.2,
            textTransform: "uppercase",
            marginBottom: 6,
            color: colors.textMuted,
        },
        input: {
            borderWidth: 1,
            borderRadius: 14,
            paddingHorizontal: 14,
            paddingVertical: 11,
            fontSize: 15,
            fontWeight: "500",
            backgroundColor: colors.backgrounds.input,
            borderColor: colors.border,
            color: colors.text,
        },
        multilineInput: {
            minHeight: 90,
            textAlignVertical: "top",
        },
        inputRow: {
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
        },
        flex1: {
            flex: 1,
        },
        errorText: {
            fontSize: 14,
            fontWeight: "600",
            color: colors.danger,
        },
        // Seçim çipleri
        chips: {
            gap: 8,
            paddingVertical: 2,
        },
        chip: {
            paddingHorizontal: 14,
            paddingVertical: 7,
            borderRadius: 18,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.surface,
        },
        chipSelected: {
            borderColor: "rgba(184,146,90,0.6)",
            backgroundColor: "#6e1f2e",
        },
        chipText: {
            fontSize: 13,
            fontWeight: "600",
            color: colors.textMuted,
        },
        chipTextSelected: {
            color: "#f2eae1",
        },
        // Alt alta sarılan çipler (ilgi alanları)
        chipsWrap: {
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 8,
        },
        chipWithIcon: {
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
            paddingHorizontal: 12,
        },
        // Kişi detayındaki ilgi alanı etiketleri
        tag: {
            flexDirection: "row",
            alignItems: "center",
            gap: 5,
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.bg,
        },
        tagText: {
            fontSize: 11,
            fontWeight: "600",
            color: colors.textMuted,
        },
        // Öneri satırındaki küçük "+ Fikir" butonu
        smallChipButton: {
            flexDirection: "row",
            alignItems: "center",
            gap: 2,
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 14,
            borderWidth: 1,
            borderColor: "rgba(184,146,90,0.5)",
            backgroundColor: "rgba(110,31,46,0.12)",
        },
        smallChipButtonText: {
            color: colors.primary,
            fontSize: 11,
            fontWeight: "700",
        },
        // Butonlar
        buttonRow: {
            flexDirection: "row",
            gap: 12,
        },
        button: {
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            gap: 6,
            paddingVertical: 13,
            borderRadius: 14,
            borderWidth: 1,
            borderColor: "rgba(184,146,90,0.4)",
        },
        buttonText: {
            color: "#f2eae1",
            fontSize: 14,
            fontWeight: "700",
        },
        // Fiyat grafiği
        chart: {
            flexDirection: "row",
            alignItems: "flex-end",
            gap: 10,
            height: 170,
        },
        chartColumn: {
            flex: 1,
            alignItems: "center",
            gap: 4,
        },
        chartBar: {
            width: "60%",
            minHeight: 4,
            borderRadius: 6,
        },
        chartValue: {
            fontSize: 12,
            fontWeight: "700",
            color: colors.text,
        },
        chartLabel: {
            height: 16,
            fontSize: 11,
            color: colors.textMuted,
        },
        // Ayar satırı (switch)
        // Tek kart içinde alt alta satırlar
        groupCard: {
            borderRadius: 18,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.surface,
            overflow: "hidden",
        },
        groupRow: {
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
            paddingVertical: 13,
            paddingHorizontal: 14,
            borderTopWidth: 1,
            borderTopColor: colors.border,
        },
        groupRowFirst: {
            borderTopWidth: 0,
        },
        // Profil kartı
        profileRow: {
            flexDirection: "row",
            alignItems: "center",
            gap: 14,
        },
        profileName: {
            fontFamily: "serif",
            fontSize: 21,
            fontWeight: "700",
            color: colors.text,
        },
        profileMeta: {
            flexDirection: "row",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 8,
            marginTop: 4,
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
        cardDivider: {
            borderTopWidth: 1,
            borderTopColor: colors.border,
            paddingTop: 12,
        },
        // Durum etiketleri (Fikir / Alındı / Verildi / Hedef Fiyatta)
        statusBadge: {
            alignSelf: "flex-start",
            paddingHorizontal: 8,
            paddingVertical: 2,
            borderRadius: 10,
            marginTop: 3,
        },
        statusBadgeText: {
            fontSize: 10,
            fontWeight: "700",
        },
        // Hedef fiyat bandı
        successBanner: {
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            padding: 14,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: "rgba(42,111,82,0.3)",
            backgroundColor: "rgba(42,111,82,0.14)",
        },
        successDot: {
            width: 10,
            height: 10,
            borderRadius: 5,
            backgroundColor: colors.success,
        },
        successText: {
            flex: 1,
            fontSize: 13,
            fontWeight: "700",
            color: colors.success,
        },
        // Hediye detayındaki durum seçimi (3 eşit buton)
        statusGrid: {
            flexDirection: "row",
            gap: 8,
            marginTop: 4,
        },
        statusOption: {
            flex: 1,
            alignItems: "center",
            paddingVertical: 10,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.bg,
        },
        statusOptionSelected: {
            backgroundColor: "#6e1f2e",
            borderColor: "rgba(184,146,90,0.45)",
        },
        statusOptionText: {
            fontSize: 13,
            fontWeight: "600",
            color: colors.textMuted,
        },
        statusOptionTextSelected: {
            color: "#f2eae1",
        },
        goldButton: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            paddingVertical: 12,
            borderRadius: 12,
        },
        goldButtonText: {
            fontSize: 13,
            fontWeight: "700",
            color: "#2c1a1d",
        },
        chartTarget: {
            position: "absolute",
            left: 0,
            right: 0,
            borderTopWidth: 1.5,
            borderStyle: "dashed",
            borderColor: colors.accent,
        },
        chartLegend: {
            fontSize: 11,
            fontWeight: "600",
            color: colors.warning,
        },
        switchRow: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
        },
    });

    return styles;
};
