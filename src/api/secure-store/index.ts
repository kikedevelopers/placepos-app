import * as SecureStore from 'expo-secure-store'

const TOKEN_KEY = 'pos_app.auth_token'

export const getAuthToken = async (): Promise<string | null> => {
    return SecureStore.getItemAsync(TOKEN_KEY)
}

export const setAuthToken = async (token: string): Promise<void> => {
    await SecureStore.setItemAsync(TOKEN_KEY, token)
}

export const removeAuthToken = async (): Promise<void> => {
    await SecureStore.deleteItemAsync(TOKEN_KEY)
}
