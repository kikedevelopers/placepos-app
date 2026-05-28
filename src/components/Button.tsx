import { forwardRef } from 'react'
import {
    ActivityIndicator,
    Pressable,
    PressableProps,
    Text,
    View
} from 'react-native'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonProps = Omit<PressableProps, 'children'> & {
    label: string
    variant?: ButtonVariant
    size?: ButtonSize
    loading?: boolean
    leftIcon?: React.ReactNode
    rightIcon?: React.ReactNode
}

const variantClasses: Record<ButtonVariant, { container: string; text: string }> = {
    primary: {
        container: 'bg-primary active:opacity-90',
        text: 'text-primary-foreground'
    },
    secondary: {
        container: 'bg-secondary border border-border active:opacity-80',
        text: 'text-secondary-foreground'
    },
    ghost: {
        container: 'bg-transparent active:bg-accent',
        text: 'text-foreground'
    },
    destructive: {
        container: 'bg-destructive active:opacity-90',
        text: 'text-destructive-foreground'
    }
}

const sizeClasses: Record<ButtonSize, { container: string; text: string }> = {
    sm: { container: 'h-9 px-3 rounded-md', text: 'text-sm' },
    md: { container: 'h-11 px-4 rounded-lg', text: 'text-base' },
    lg: { container: 'h-12 px-5 rounded-lg', text: 'text-base' }
}

export const Button = forwardRef<View, ButtonProps>(function Button(
    {
        label,
        variant = 'primary',
        size = 'md',
        loading = false,
        leftIcon,
        rightIcon,
        disabled,
        className,
        ...rest
    },
    ref
) {
    const v = variantClasses[variant]
    const s = sizeClasses[size]
    const isDisabled = disabled || loading

    return (
        <Pressable
            ref={ref}
            disabled={isDisabled}
            className={`${v.container} ${s.container} flex-row items-center justify-center ${
                isDisabled ? 'opacity-50' : ''
            } ${className ?? ''}`}
            {...rest}
        >
            {loading ? (
                <ActivityIndicator color="white" />
            ) : (
                <>
                    {leftIcon ? <View className="mr-2">{leftIcon}</View> : null}
                    <Text className={`${v.text} ${s.text} font-medium`}>{label}</Text>
                    {rightIcon ? <View className="ml-2">{rightIcon}</View> : null}
                </>
            )}
        </Pressable>
    )
})
