import { StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';

export const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.inputBackground,
        paddingHorizontal: 16,
        paddingVertical: 8,
        margin: 4,
        borderRadius: 8,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },
    buttonText: {
        color: colors.text,
        fontWeight: 500,
    },
    buttonPrimary: {
        backgroundColor: colors.primary,
    },
    buttonSecondary: {
        backgroundColor: colors.secondary,
    },
    buttonTertiary: {
        backgroundColor: colors.tertiary,
    },
    buttonQuaternary: {
        backgroundColor: colors.quaternary,
    },
    buttonSelected: {
        backgroundColor: colors.selected,
    },
    disabled: {
        opacity: 0.5
    }
})
