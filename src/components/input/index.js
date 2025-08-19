import React from "react";
import { View, Text, TextInput } from "react-native";
import { styles } from "./styles";

/**
 * Input Component
 * 
 * Props:
 * - label (string): Texto acima do campo
 * - placeholder (string): Texto de placeholder
 * - value (string): Valor controlado
 * - onChangeText (function): Função para mudar valor
 * - variant (string): "default" | "error" | "success"
 * - disabled (boolean): Desabilita o campo
 * - errorMessage (string): Texto de erro abaixo do campo
 * - iconLeft (ReactNode): Ícone antes do texto
 * - iconRight (ReactNode): Ícone depois do texto
 * - style (object): Estilo extra para o container
 * - inputStyle (object): Estilo extra para o TextInput
 */
export function Input({
    label,
    placeholder = "",
    value,
    onChangeText,
    variant,
    disabled = false,
    errorMessage,
    iconLeft,
    iconRight,
    style,
    inputStyle,
    keyboardType = "default",
    ...rest
}) {
    const variantStyles = { primary: styles.inputPrimary, secondary: styles.inputSecondary, tertiary: styles.inputTertiary, };
    const inputVariantStyle = variantStyles[variant] || styles.inputDefault;

    return (
        <View style={[styles.container, style]}>
            {label && <Text style={styles.label}>{label}</Text>}

            <View style={[styles.inputWrapper, inputVariantStyle, disabled && styles.disabled]}>
                {iconLeft && <View style={styles.icon}>{iconLeft}</View>}

                <TextInput
                    style={[styles.input, inputStyle]}
                    placeholder={placeholder}
                    value={value}
                    onChangeText={onChangeText}
                    editable={!disabled}
                    placeholderTextColor="#999"
                    keyboardType={keyboardType}
                    {...rest}
                />

                {iconRight && <View style={styles.icon}>{iconRight}</View>}
            </View>

            {errorMessage && <Text style={styles.errorMessage}>{errorMessage}</Text>}
        </View>
    );
}
