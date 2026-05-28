import { Text, TextProps } from 'react-native'

export const Label = ({ children, className, ...rest }: TextProps) => {
    return (
        <Text className={`text-foreground text-sm font-medium ${className ?? ''}`} {...rest}>
            {children}
        </Text>
    )
}
