import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, LoginFormData } from '../schemas/login.schema'
import { useLoginMutation } from './useLoginMutation'

type LoginErrorField = 'user' | 'password' | null

type LoginError = {
    type: LoginErrorField
    message: string
}

// El interceptor de axios (src/api/config.ts) aplana el error a
// { status, success, error, payload? }. No existe err.response aquí.
type ApiError = {
    status?: number
    error?: string
    message?: string
    payload?: { code?: string; details?: unknown }
}

// Códigos por campo del contrato PlacePos (compat). pos_api es anti-enumeración:
// devuelve 401 "Credenciales inválidas" sin código, que se muestra como banner.
const FIELD_BY_CODE: Record<string, LoginError> = {
    USER_NOT_FOUND: { type: 'user', message: 'No existe una cuenta con ese correo o usuario' },
    INVALID_PASSWORD: { type: 'password', message: 'La contraseña ingresada es incorrecta' },
    LOGIN_DISABLED: { type: 'user', message: 'Este usuario no está habilitado para iniciar sesión' }
}

const resolveError = (raw: unknown): LoginError => {
    const err = raw as ApiError
    const message = err.error ?? err.message ?? ''
    // Código programático: en pos_api siempre en payload.code. Por compat con
    // PlacePos también aceptamos que el propio `error` sea uno de los códigos.
    const mapped = (err.payload?.code && FIELD_BY_CODE[err.payload.code]) || FIELD_BY_CODE[message]
    if (mapped) return mapped

    return { type: null, message: message || 'Ocurrió un error al iniciar sesión' }
}

export const useLoginForm = () => {
    const [loginError, setLoginError] = useState<LoginError>({ type: null, message: '' })
    const loginMutation = useLoginMutation()

    const {
        control,
        handleSubmit,
        formState: { errors }
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: { username: '', password: '' }
    })

    const clearError = () => setLoginError({ type: null, message: '' })

    const onSubmit = handleSubmit((data) => {
        clearError()
        loginMutation.mutate(data, {
            onError: (error) => setLoginError(resolveError(error))
        })
    })

    return {
        control,
        errors,
        isSubmitting: loginMutation.isPending,
        loginError,
        clearError,
        onSubmit
    }
}
