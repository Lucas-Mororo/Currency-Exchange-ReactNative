import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import { currencies } from "../../constants/currencies";

/**
 * ResultCard Component - Exibe o resultado da conversão de moedas
 * 
 * Props:
 * - fromCurrency (string): Código da moeda de origem (ex: "USD")
 * - toCurrency (string): Código da moeda de destino (ex: "BRL")
 * - amount (string): Valor original a ser convertido (ex: "100.00")
 * - convertedAmount (string): Valor após conversão (ex: "520.50")
 * - rate (string): Taxa de câmbio utilizada (ex: "5.205")
 * - lastUpdated (string): Data/hora da última atualização (ex: "15/08/2023 14:30")
 * - onPress (function): Função chamada quando o card é pressionado
 * - variant (string): "default" | "highlight" - Define o estilo visual
 * - style (object): Estilos adicionais para o container
 */
export function ResultCard({
    fromCurrency = "USD", // Valor padrão caso não seja fornecido
    toCurrency = "BRL",  // Valor padrão caso não seja fornecido
    amount = "0.00",     // Valor padrão caso não seja fornecido
    convertedAmount = "0.00",
    rate,
    lastUpdated,
    onPress,
    variant = "default",
    style,
}) {
    const fromSymbol = currencies.find(currency => currency.code === fromCurrency)?.symbol || '';
    const toSymbol = currencies.find(currency => currency.code === toCurrency)?.symbol || '';

    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.8}
            style={[styles.cardContainer, styles[variant], style]}
        >
            {/* Cabeçalho com par de moedas e data de atualização */}
            <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>
                    {fromCurrency} → {toCurrency}
                </Text>
                {lastUpdated && (
                    <Text style={styles.cardSubtitle}>
                        Atualizado: {lastUpdated}
                    </Text>
                )}
            </View>

            {/* Corpo com os valores de conversão */}
            <View style={styles.cardBody}>
                {/* Linha com valor original */}
                <View style={styles.amountRow}>
                    <Text style={styles.amountLabel}>Valor original:</Text>
                    <Text style={styles.amountValue} testID="original-amount">
                        {amount} {fromSymbol}
                    </Text>
                </View>

                {/* Linha com valor convertido (destaque) */}
                <View style={styles.amountRow}>
                    <Text style={styles.amountLabel}>Valor convertido:</Text>
                    <Text style={styles.convertedValue} testID="converted-amount">
                        {convertedAmount} {toSymbol}
                    </Text>
                </View>

                {/* Taxa de câmbio (opcional) */}
                {rate && (
                    <View style={styles.rateContainer}>
                        <Text style={styles.rateText} testID="exchange-rate">
                            1 {fromCurrency} = {rate} {toCurrency}
                        </Text>
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );
}