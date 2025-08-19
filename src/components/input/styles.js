import { StyleSheet } from "react-native";
import { colors } from "../../styles/colors";

export const styles = StyleSheet.create({
    container: {
        width: "100%",
        marginBottom: 16
    },
    label: {
        fontSize: 16,
        fontWeight: "500",
        marginBottom: 6,
        color: colors.textSecondary,
    },
    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 10,
        backgroundColor: colors.inputBackground
    },
    default: {
        // borderColor: "#ccc"
    },
    error: {
        borderColor: "#ff4d4f"
    },
    success: {
        borderColor: "#28a745"
    },
    input: {
        flex: 1,
        height: 60,
        fontSize: 24,
        color: colors.text,
        backgroundColor: colors.inputBackground,
    },
    disabled: {
        opacity: 0.5
    },
    errorMessage: {
        color: "#ff4d4f",
        fontSize: 12,
        marginTop: 4
    },
    icon: {
        marginHorizontal: 6
    }
});
