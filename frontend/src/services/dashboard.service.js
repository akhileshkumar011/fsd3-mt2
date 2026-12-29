import { request } from './item.service.js';

export const getDashboard = () => request('/api/dashboard');
