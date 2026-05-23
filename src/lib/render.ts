import axios from 'axios';
import { CONFIG } from './config';

const PROXY_URL = 'https://api.allorigins.win/raw?url=';
const RENDER_API_URL = 'https://api.render.com/v1';

export const renderService = {
  async listServices() {
    try {
      const url = `${RENDER_API_URL}/services?limit=20`;
      const response = await axios.get(PROXY_URL + encodeURIComponent(url), {
        headers: { 'Authorization': `Bearer ${CONFIG.HOSTING_API_KEY}` }
      });
      return response.data;
    } catch (error) {
      console.error('Render List Error:', error);
      return [];
    }
  },

  async suspendService(serviceId: string) {
    const url = `${RENDER_API_URL}/services/${serviceId}/suspend`;
    return axios.post(PROXY_URL + encodeURIComponent(url), {}, {
      headers: { 'Authorization': `Bearer ${CONFIG.HOSTING_API_KEY}` }
    });
  },

  async resumeService(serviceId: string) {
    const url = `${RENDER_API_URL}/services/${serviceId}/resume`;
    return axios.post(PROXY_URL + encodeURIComponent(url), {}, {
      headers: { 'Authorization': `Bearer ${CONFIG.HOSTING_API_KEY}` }
    });
  },

  async restartService(serviceId: string) {
    // Na Render, um novo deploy equivale a um restart completo
    const url = `${RENDER_API_URL}/services/${serviceId}/deploys`;
    return axios.post(PROXY_URL + encodeURIComponent(url), {}, {
      headers: { 'Authorization': `Bearer ${CONFIG.HOSTING_API_KEY}` }
    });
  },

  async getServiceLogs(serviceId: string) {
    // Logs na Render via API retornam uma URL de stream ou histórico
    const url = `${RENDER_API_URL}/services/${serviceId}/deploys?limit=1`;
    const response = await axios.get(PROXY_URL + encodeURIComponent(url), {
      headers: { 'Authorization': `Bearer ${CONFIG.HOSTING_API_KEY}` }
    });
    return response.data;
  }
};
