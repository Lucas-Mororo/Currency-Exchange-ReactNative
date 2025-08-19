/**
 * Obtém a taxa de câmbio para uma moeda específica
 * @param {string} fromCurrency - Código da moeda de origem (ex: 'USD', 'BRL')
 * @returns {Promise<object>} Dados da taxa de câmbio
 * @throws {Error} Quando ocorre um erro na requisição
 */
export async function getExchangeRate(fromCurrency) {
    try {
        if (!fromCurrency || typeof fromCurrency !== 'string') {
            throw new Error('Moeda de origem inválida');
        }

        const apiUrl = process.env.EXPO_PUBLIC_API_URL_V4;
        if (!apiUrl) {
            throw new Error('URL da API não configurada');
        }

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000);

        const response = await fetch(`${apiUrl}/${fromCurrency.toUpperCase()}`, {
            signal: controller.signal,
            headers: { 'Accept': 'application/json', 'Content-Type': 'application/json', },
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(
                errorData.message ||
                `Erro ao buscar taxa de câmbio: ${response.statusText}`
            );
        }

        const data = await response.json();

        // Validação básica dos dados recebidos
        if (!data || typeof data !== 'object') {
            throw new Error('Resposta da API inválida');
        }

        return data;
    } catch (error) {
        console.error('Erro na requisição de taxa de câmbio:', error);

        // Mensagens mais amigáveis para o usuário
        let userMessage = 'Erro ao buscar taxa de câmbio. Tente novamente mais tarde.';
        if (error.name === 'AbortError') {
            userMessage = 'A requisição demorou muito. Verifique sua conexão e tente novamente.';
        }

        // Alert movido para o componente que chama esta função
        throw new Error(userMessage);
    }
}