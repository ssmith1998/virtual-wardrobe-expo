
import * as SecureStore from 'expo-secure-store';

const ACCESS_TOKEN = 'access_token';
const REFRESH_TOKEN = 'refresh_token';
const REFRESH_TOKEN_EXPIRY = 'refresh_token_expiry';

function requireToken(value: unknown, name: string): string {
  if (typeof value !== 'string' || value.length === 0) {
    throw new Error(`Login response must include a non-empty ${name} string.`);
  }

  return value;
}

function normalizeExpiry(value: unknown): string {
  if (typeof value === 'string' && value.length > 0) {
    return value;
  }

  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value);
  }

  throw new Error('Login response must include a string or numeric refresh token expiry.');
}

export const tokenStorage = {
  async saveTokens(
    accessToken: unknown,
    refreshToken: unknown,
    refreshTokenExpiry: unknown
  ) {
    const storedAccessToken = requireToken(accessToken, 'access token');
    const storedRefreshToken = requireToken(refreshToken, 'refresh token');
    const storedRefreshTokenExpiry = normalizeExpiry(refreshTokenExpiry);

    await SecureStore.setItemAsync(ACCESS_TOKEN, storedAccessToken);
    await SecureStore.setItemAsync(REFRESH_TOKEN, storedRefreshToken);
    await SecureStore.setItemAsync(REFRESH_TOKEN_EXPIRY, storedRefreshTokenExpiry);
  },

  async getAccessToken() {
    return SecureStore.getItemAsync(ACCESS_TOKEN);
  },

  async getRefreshToken() {
    return SecureStore.getItemAsync(REFRESH_TOKEN);
  },

   async getRefreshTokenExpiry() {
    return SecureStore.getItemAsync(REFRESH_TOKEN_EXPIRY);
  },

  async clearTokens() {
    await SecureStore.deleteItemAsync(ACCESS_TOKEN);
    await SecureStore.deleteItemAsync(REFRESH_TOKEN);
    await SecureStore.deleteItemAsync(REFRESH_TOKEN_EXPIRY);
  },
};

export default tokenStorage;
