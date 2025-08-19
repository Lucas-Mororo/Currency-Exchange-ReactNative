import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Text, Platform, KeyboardAvoidingView, ScrollView } from 'react-native';
import { Button } from './src/components/Button';
import { styles } from './App.styles';
import { currencies } from './src/constants/currencies';
import { Input } from './src/components/input';
import { MoveDownIcon, MoveUpIcon } from 'lucide-react-native';
import { ResultCard } from './src/components/ResultCard';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { getExchangeRate } from './src/services/api';

export default function App() {
  const [amount, setAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState('BRL');
  const [toCurrency, setToCurrency] = useState('USD');
  const [result, setResult] = useState('');
  const [lastUpdated, setLastUpdated] = useState('');
  const [loading, setLoading] = useState(false);
  const [exchangeRate, setExchangeRate] = useState(null);

  async function fetchExchangeRates() {
    try {
      setLoading(true);

      const data = await getExchangeRate(fromCurrency);
      if (!amount) return;

      const rate = data.rates?.[toCurrency];
      if (!rate)
        throw new Error(`Não foi possível encontrar a taxa para ${toCurrency}`);

      const result = parseFloat(amount) * rate;
      if (isNaN(result))
        throw new Error("Valor inválido para cálculo de conversão");

      setExchangeRate(rate);
      setResult(result.toFixed(2));

      const timestamp = data.time_last_updated * 1000;
      if (!timestamp)
        throw new Error("Data de atualização inválida");

      const formattedDate = new Date(timestamp).toLocaleString("pt-BR", {
        dateStyle: "short",
        timeStyle: "short",
        timeZone: "America/Sao_Paulo",
      });
      setLastUpdated(formattedDate);


    } catch (error) {
      console.error("Erro em fetchExchangeRates:", error);
      throw new Error(error.message || "Erro inesperado ao converter moeda.");
    } finally {
      setLoading(false);
    }
  }

  function swapCurrency() {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setResult('');
  }

  return (
    <SafeAreaProvider>
      {/* StatusBar transparente */}
      <StatusBar style="light" translucent backgroundColor="transparent" />

      <SafeAreaView style={styles.container} edges={['right', 'bottom', 'left']}>
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <ScrollView style={styles.scrollView}>

            <View style={styles.content}>
              <View style={styles.header}>
                <Text style={styles.title}>Conversor de Moedas</Text>
                <Text style={styles.subTitle}>Converta valores entre diferentes moedas</Text>
              </View>

              <View style={styles.card}>
                <View>
                  <Text style={styles.label}>De:</Text>

                  <View style={styles.currencyGrid}>
                    {currencies.map((currency) => (
                      <Button
                        isSelected={currency.code === fromCurrency}
                        onPress={() => setFromCurrency(currency.code)}
                        key={currency.code} text={currency.code}
                      />
                    ))}
                  </View>
                </View>

                <View>
                  <Input placeholder='0.00' keyboardType={"numeric"} label={"Valor: "} value={amount} onChangeText={setAmount} />

                  <Button
                    style={{
                      paddingHorizontal: 24,
                      paddingVertical: 16,
                      borderRadius: 12,
                    }}
                    variant='tertiary'
                    icon={
                      <View style={styles.viewBottonIcons}>
                        <MoveUpIcon style={{ color: "white" }} />
                        <MoveDownIcon style={{ color: "white" }} />
                      </View>
                    }
                    isSelected
                    onPress={() => { swapCurrency(); }}
                  />
                </View>

                <View>
                  <Text style={styles.label}>Para:</Text>

                  <View style={styles.currencyGrid}>
                    {currencies.map((currency) => (
                      <Button
                        isSelected={currency.code === toCurrency}
                        onPress={() => setToCurrency(currency.code)}
                        variant='secondary' key={currency.code} text={currency.code}
                      />
                    ))}
                  </View>
                </View>
              </View>

              <Button
                style={{ paddingHorizontal: 24, paddingVertical: 16, borderRadius: 12, }}
                textStyle={{ fontSize: 20, fontWeight: 700 }}
                text='Converter'
                isSelected
                onPress={() => { fetchExchangeRates() }}
                disabled={!amount || !fromCurrency || !toCurrency || loading}
                loading={loading}
              />
            </View>

            {result &&
              <ResultCard
                fromCurrency={fromCurrency}
                toCurrency={toCurrency}
                amount={amount}
                convertedAmount={result}
                rate={exchangeRate}
                lastUpdated={lastUpdated}
                onPress={() => console.log('Card pressionado')}
                variant="highlight"
              />
            }

          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
