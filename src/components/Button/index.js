import React from "react";
import { Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { styles } from "./styles";

/**
 * Button Component
 *
 * Props:
 * - text (string): Texto exibido no botão
 * - onPress (function): Função chamada ao clicar
 * - variant (string): "primary" | "secondary" | "tertiary"
 * - isSelected (boolean): Estilo de seleção
 * - disabled (boolean): Desabilita o botão
 * - loading (boolean): Mostra indicador de carregamento
 * - style (object): Estilo extra para o botão
 * - textStyle (object): Estilo extra para o texto
 * - icon (ReactNode): Ícone opcional antes do texto
 */
export function Button({
    text = "",
    onPress = () => { },
    variant = "primary",
    isSelected = false,
    disabled = false,
    loading = false,
    style,
    textStyle,
    icon,
}) {
    const variantStyles = { primary: styles.buttonPrimary, secondary: styles.buttonSecondary, tertiary: styles.buttonTertiary };
    const baseVariantStyle = variantStyles[variant] || styles.buttonPrimary;

    return (
        <TouchableOpacity
            style={[
                styles.button,
                isSelected && baseVariantStyle,
                disabled && styles.disabled,
                style,
            ]}
            onPress={!disabled && !loading ? onPress : undefined}
            activeOpacity={0.8}
            disabled={disabled || loading}
        >
            {loading ? (
                <ActivityIndicator color="#FFF" />
            ) : (
                <>
                    {icon &&
                        React.cloneElement(icon, {
                            style: [{ marginRight: 8 }, icon.props.style],
                        })}
                    <Text style={[styles.buttonText, textStyle]}>{text}</Text>
                </>
            )}
        </TouchableOpacity>
    );
}
