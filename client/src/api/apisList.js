
const API_URL = import.meta.env.VITE_API_URL;

export const registerapi = `${API_URL}/auth/register`;
export const loginapi = `${API_URL}/auth/login`;
export const meapi = `${API_URL}/me`;
export const logoutapi = `${API_URL}/logout`;