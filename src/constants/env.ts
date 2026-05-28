import Constants from 'expo-constants'

type EnvConfig = {
    apiBaseUrl: string
}

const extra = (Constants.expoConfig?.extra ?? {}) as Partial<EnvConfig>

/**
 * URL base del backend. Orden de precedencia (de mayor a menor):
 *   1. `EXPO_PUBLIC_API_URL` — variable de entorno (`.env`). Es lo único que se
 *      cambia para apuntar a dev (túnel ngrok), staging o producción. Expo la
 *      inyecta en build; en prod basta con definirla en EAS/CI.
 *   2. `app.json > extra.apiBaseUrl` — default versionado del repo.
 *   3. `http://localhost:3010` — último recurso (pos_api local).
 */
export const env: EnvConfig = {
    apiBaseUrl:
        process.env.EXPO_PUBLIC_API_URL ?? extra.apiBaseUrl ?? 'http://localhost:3010'
}
