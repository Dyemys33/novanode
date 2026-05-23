import axios from 'axios';
import { CONFIG } from './config';

// Proxy robusto que permite headers personalizados
const PROXY_URL = 'https://api.allorigins.win/raw?url=';
const ASAAS_API_URL = 'https://api.asaas.com/v3';

const cleanCpfCnpj = (val: string) => val.replace(/\D/g, '');

export const asaasService = {
  async createCustomer(name: string, cpfCnpj: string, email: string) {
    try {
      const url = `${ASAAS_API_URL}/customers`;
      const response = await axios({
        method: 'post',
        url: PROXY_URL + encodeURIComponent(url),
        data: {
          name,
          cpfCnpj: cleanCpfCnpj(cpfCnpj),
          email,
        },
        headers: {
          'access_token': CONFIG.PAYMENT_API_KEY,
          'Content-Type': 'application/json'
        }
      });
      return response.data;
    } catch (error: any) {
      console.error('Asaas Customer Error:', error.response?.data || error.message);
      throw error;
    }
  },

  async createPayment(customerId: string, value: number, description: string) {
    try {
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 2); // 2 dias de validade
      
      const url = `${ASAAS_API_URL}/payments`;
      const response = await axios({
        method: 'post',
        url: PROXY_URL + encodeURIComponent(url),
        data: {
          customer: customerId,
          billingType: 'PIX',
          value,
          dueDate: dueDate.toISOString().split('T')[0],
          description,
        },
        headers: {
          'access_token': CONFIG.PAYMENT_API_KEY,
          'Content-Type': 'application/json'
        }
      });
      return response.data;
    } catch (error: any) {
      console.error('Asaas Payment Error:', error.response?.data || error.message);
      throw error;
    }
  },

  async getPixQrCode(paymentId: string) {
    try {
      const url = `${ASAAS_API_URL}/payments/${paymentId}/pixQrCode`;
      const response = await axios({
        method: 'get',
        url: PROXY_URL + encodeURIComponent(url),
        headers: {
          'access_token': CONFIG.PAYMENT_API_KEY
        }
      });
      return response.data;
    } catch (error: any) {
      console.error('Asaas QR Error:', error.response?.data || error.message);
      throw error;
    }
  },

  async checkPaymentStatus(paymentId: string) {
    try {
      const url = `${ASAAS_API_URL}/payments/${paymentId}`;
      const response = await axios({
        method: 'get',
        url: PROXY_URL + encodeURIComponent(url),
        headers: {
          'access_token': CONFIG.PAYMENT_API_KEY
        }
      });
      return response.data.status;
    } catch (error: any) {
      console.error('Asaas Status Error:', error.response?.data || error.message);
      throw error;
    }
  }
};
