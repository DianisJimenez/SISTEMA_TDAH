import { writable } from 'svelte/store';

const storedToken = typeof localStorage !== 'undefined' ? localStorage.getItem('access_token') : null;
const storedUser = typeof localStorage !== 'undefined' ? localStorage.getItem('current_user') : null;

export const token = writable(storedToken || null);
export const current_user = writable(storedUser ? JSON.parse(storedUser) : null);
export const isAuthenticated = writable(!!storedToken);

/**
 * Se llama cuando el login responde bien.
 * accessToken: string que manda el backend (data.access_token)
 * user: objeto current_user (nombre, apellidoP, apellidoM, rol) -- si tu compañero
 *       todavía no lo regresa en el login, puedes dejarlo en null y luego
 *       hacer un fetch a /api/me para completarlo.
 */
/**
 * @param {string} accessToken
 * @param {{nombre?: string, apellidoP?: string, apellidoM?: string, rol?: string} | null} user
 */
export function setSession(accessToken, user = null) {
  token.set(accessToken);
  isAuthenticated.set(true);
  localStorage.setItem('access_token', accessToken);

  if (user) {
    current_user.set(user);
    localStorage.setItem('current_user', JSON.stringify(user));
  }
}

export function logout() {
  token.set(null);
  current_user.set(null);
  isAuthenticated.set(false);
  localStorage.removeItem('access_token');
  localStorage.removeItem('current_user');
}