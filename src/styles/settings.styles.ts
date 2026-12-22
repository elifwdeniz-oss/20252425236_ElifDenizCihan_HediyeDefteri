import {ColorScheme} from "@/hooks/useTheme";
import {StyleSheet} from "react-native";

export const createSettingsStyles = (colors: ColorScheme) => {
    const styles = StyleSheet.create({
        container: {
            flex: 1,
        },
        safeArea: {
            flex: 1,
        },
        header: {
            paddingHorizontal: 20,
            paddingTop: 20,
            paddingBottom: 14,
        },
        subtitle: {
            fontSize: 13,
            color: colors.textMuted,
            marginTop: 2,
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
        title: {
            fontFamily: "serif",
            fontSize: 28,
            fontWeight: "700",
            color: colors.text,
        },
        scrollView: {
            flex: 1,
        },
        content: {
            paddingHorizontal: 16,
            gap: 14,
            paddingBottom: 120,
        },
        section: {
            borderRadius: 18,
            padding: 18,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.surface,
        },
        sectionTitle: {
            fontSize: 11,
            fontWeight: "700",
            letterSpacing: 1.5,
            textTransform: "uppercase",
            marginBottom: 14,
            color: colors.textMuted,
        },
        sectionTitleDanger: {
            fontSize: 11,
            fontWeight: "700",
            letterSpacing: 1.5,
            textTransform: "uppercase",
            marginBottom: 6,
            color: colors.danger,
        },
        // Bütçe
        budgetAmount: {
            fontSize: 30,
            fontWeight: "800",
            color: colors.text,
            marginBottom: 12,
        },
        budgetTotal: {
            fontSize: 17,
            fontWeight: "600",
            color: colors.textMuted,
        },
        progressBar: {
            height: 10,
            borderRadius: 5,
            overflow: "hidden",
            backgroundColor: colors.bg,
        },
        progressFill: {
            height: "100%",
            borderRadius: 5,
        },
        budgetStatus: {
            fontSize: 15,
            fontWeight: "700",
            marginTop: 12,
        },
        budgetRow: {
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            marginBottom: 12,
        },
        budgetName: {
            width: 80,
            fontSize: 15,
            fontWeight: "600",
            color: colors.text,
        },
        budgetBar: {
            flex: 1,
        },
        budgetValue: {
            minWidth: 72,
            textAlign: "right",
            fontSize: 14,
            fontWeight: "700",
            color: colors.primary,
        },
        budgetInputRow: {
            flexDirection: "row",
            gap: 12,
            marginTop: 8,
        },
        input: {
            flex: 1,
            borderWidth: 1,
            borderRadius: 12,
            paddingHorizontal: 14,
            paddingVertical: 9,
            fontSize: 14,
            fontWeight: "600",
            backgroundColor: colors.backgrounds.input,
            borderColor: colors.border,
            color: colors.text,
        },
        smallButton: {
            paddingHorizontal: 16,
            borderRadius: 12,
            justifyContent: "center",
            alignItems: "center",
        },
        smallButtonText: {
            color: "#f2eae1",
            fontSize: 13,
            fontWeight: "700",
        },
        // Yıllık bütçe kartı
        budgetHeader: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
        },
        budgetPercent: {
            fontSize: 13,
            fontWeight: "800",
            color: colors.primary,
        },
        budgetSummary: {
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 12,
        },
        budgetSummaryText: {
            fontSize: 13,
            color: colors.textMuted,
        },
        budgetSummaryBold: {
            fontWeight: "800",
            color: colors.text,
        },
        budgetDivider: {
            borderTopWidth: 1,
            borderTopColor: colors.border,
            marginTop: 14,
            paddingTop: 14,
        },
        // Kişi bazlı harcama
        personSpend: {
            gap: 6,
            marginBottom: 14,
        },
        personSpendTop: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
        },
        personSpendLeft: {
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
        },
        personSpendName: {
            fontFamily: "serif",
            fontSize: 15,
            fontWeight: "700",
            color: colors.text,
        },
        personSpendValue: {
            fontSize: 13,
            fontWeight: "800",
            color: colors.text,
        },
        thinBar: {
            height: 6,
            borderRadius: 3,
            overflow: "hidden",
            backgroundColor: colors.bg,
        },
        mutedText: {
            fontSize: 14,
            color: colors.textMuted,
        },
        // İstatistik kartları
        statsContainer: {
            gap: 10,
        },
        statCard: {
            flexDirection: "row",
            alignItems: "center",
            padding: 14,
            borderRadius: 14,
            borderLeftWidth: 3,
            backgroundColor: colors.bg,
        },
        statIconContainer: {
            marginRight: 16,
        },
        statIcon: {
            width: 40,
            height: 40,
            borderRadius: 20,
            justifyContent: "center",
            alignItems: "center",
        },
        statNumber: {
            fontFamily: "serif",
            fontSize: 22,
            fontWeight: "700",
            color: colors.text,
        },
        statLabel: {
            fontSize: 14,
            fontWeight: "600",
            marginTop: 2,
            color: colors.textMuted,
        },
        // Tercihler
        settingItem: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingVertical: 4,
        },
        settingSub: {
            fontSize: 11,
            color: colors.textMuted,
            marginTop: 2,
        },
        settingLeft: {
            flexDirection: "row",
            alignItems: "center",
            flex: 1,
        },
        settingIcon: {
            width: 36,
            height: 36,
            borderRadius: 8,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 16,
        },
        settingText: {
            fontSize: 17,
            fontWeight: "600",
            color: colors.text,
        },
        // Tehlike
        actionButton: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingVertical: 20,
            borderBottomWidth: 1,
            borderBottomColor: colors.border,
        },
        actionLeft: {
            flexDirection: "row",
            alignItems: "center",
            flex: 1,
        },
        actionIcon: {
            width: 36,
            height: 36,
            borderRadius: 8,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 16,
        },
        actionText: {
            fontSize: 17,
            fontWeight: "600",
            color: colors.text,
        },
        actionTextDanger: {
            fontSize: 17,
            fontWeight: "600",
            color: colors.danger,
        },
    });

    return styles;
};
