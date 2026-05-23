import axios from 'axios';
import { CONFIG } from './config';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export const supportService = {
  async getChatResponse(messages: { role: 'user' | 'assistant' | 'system', content: string }[]) {
    try {
      const response = await axios.post(
        GROQ_API_URL,
        {
          model: 'mixtral-8x7b-32768',
          messages: [
            {
              role: 'system',
              content: 'Você é o Assistente Virtual da NovaNode. Seja extremamente profissional, moderno e prestativo. A NovaNode é uma empresa de hospedagem de bots para Discord de alta performance com planos de 5 a 100 reais e um plano tester gratuito de 1 hora. Não use emojis. Use um tom técnico e direto.'
            },
            ...messages
          ],
          temperature: 0.7,
          max_tokens: 1024,
        },
        {
          headers: {
            'Authorization': `Bearer ${CONFIG.SUPPORT_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );
      return response.data.choices[0].message.content;
    } catch (error: any) {
      console.error('Support API Error:', error.response?.data || error.message);
      throw error;
    }
  }
};
