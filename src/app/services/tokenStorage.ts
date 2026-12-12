
import * as SecureStore from 'expo-secure-store';

const ACCESS_TOKEN = 'access_token';
const REFRESH_TOKEN = 'refresh_token';
const REFRESH_TOKEN_EXPIRY = 'refresh_token_expiry';

export const tokenStorage = {
  async saveTokens(
    accessToken: string,
    refreshToken: string,
    refreshTokenExpiry: string
  ) {
    await SecureStore.setItemAsync(
      ACCESS_TOKEN,
      accessToken
    );

    await SecureStore.setItemAsync(
      REFRESH_TOKEN,
      refreshToken
    );

    await SecureStore.setItemAsync(
      'refresh_token_expiry',
      refreshTokenExpiry
    );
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
