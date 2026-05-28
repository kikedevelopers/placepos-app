import { forwardRef } from 'react'
import { TextInput, TextInputProps, View } from 'react-native'

type InputProps = TextInputProps & {
    rightSlot?: React.ReactNode
    invalid?: boolean
}

export const Input = forwardRef<TextInput, InputProps>(function Input(
    { className, rightSlot, invalid, ...rest },
    ref
) {
    return (
        <View
            className={`flex-row items-center bg-secondary border ${
                invalid ? 'border-destructive' : 'border-border'
            } rounded-lg h-11 px-3`}
        >
            <TextInput
                ref={ref}
                placeholderTextColor="rgb(148 163 184)"
                className={`flex-1 text-foreground text-base ${className ?? ''}`}
                {...rest}
            />
            {rightSlot ? <View className="ml-2">{rightSlot}</View> : null}
        </View>
    )
})
