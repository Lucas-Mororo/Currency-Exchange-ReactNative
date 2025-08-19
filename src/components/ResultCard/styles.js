import { StyleSheet } from "react-native";
import { colors } from "../../styles/colors";

export const styles = StyleSheet.create({
    cardContainer: {
        width: "100%",
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
        backgroundColor: colors.inputBackground,
        borderWidth: 1,
    },
    default: {
        borderColor: colors.border,
    },
    highlight: {
        borderColor: colors.primary,
        backgroundColor: colors.primaryLight,
    },
    cardHeader: {
        marginBottom: 12,
        paddingBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: "500",
        color: colors.text,
    },
    cardSubtitle: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 4,
    },
    cardBody: {
        paddingTop: 4,
    },
    amountRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginVertical: 6,
    },
    amountLabel: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    amountValue: {
        fontSize: 16,
        color: colors.text,
    },
    convertedValue: {
        fontSize: 18,
        fontWeight: "600",
        color: colors.primary,
    },
    rateContainer: {
        marginTop: 8,
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    rateText: {
        fontSize: 13,
        color: colors.textSecondary,
        textAlign: "center",
    },
});