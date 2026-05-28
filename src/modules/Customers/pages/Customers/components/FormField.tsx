import { useState } from 'react'
import { Text, TextInput, TextInputProps, View } from 'react-native'
import { Control, Controller } from 'react-hook-form'
import { CustomerFormData } from '../schemas/customer.schema'

const BORDER = 'hsla(214, 32%, 89%, 0.9)'
const FOCUS = 'hsl(217, 91%, 50%)'
const ERROR = 'hsl(0, 84%, 55%)'

type FormFieldProps = {
    control: Control<CustomerFormData>
    name: 'name' | 'doc_number' | 'phone' | 'email' | 'address'
    label: string
    placeholder?: string
    error?: string
    multiline?: boolean
    keyboardType?: TextInputProps['keyboardType']
    autoCapitalize?: TextInputProps['autoCapitalize']
    maxLength?: number
}

export const FormField = ({
    control,
    name,
    label,
    placeholder,
    error,
    multiline = false,
    keyboardType,
    autoCapitalize = 'sentences',
    maxLength
}: FormFieldProps) => {
    const [focused, setFocused] = useState(false)
    const borderColor = error ? ERROR : focused ? FOCUS : BORDER

    return (
        <View>
            <Text className="text-foreground/70 text-[13px] font-semibold mb-2 ml-0.5">{label}</Text>
            <Controller
                control={control}
                name={name}
                render={({ field: { onChange, onBlur, value } }) => (
                    <View
                        className={multiline ? 'px-3.5 py-3' : 'h-[52px] px-3.5 justify-center'}
                        style={{
                            borderWidth: 1.5,
                            borderColor,
                            borderRadius: 14,
                            backgroundColor: 'hsla(0, 0%, 100%, 0.7)'
                        }}
                    >
                        <TextInput
                            value={String(value ?? '')}
                            onChangeText={onChange}
                            onFocus={() => setFocused(true)}
                            onBlur={() => {
                                setFocused(false)
                                onBlur()
                            }}
                            placeholder={placeholder}
                            placeholderTextColor="hsl(215, 16%, 62%)"
                            selectionColor={FOCUS}
                            multiline={multiline}
                            keyboardType={keyboardType}
                            autoCapitalize={autoCapitalize}
                            autoCorrect={false}
                            maxLength={maxLength}
                            className="text-foreground text-base"
                            style={{
                                paddingVertical: 0,
                                textAlignVertical: multiline ? 'top' : 'center',
                                minHeight: multiline ? 72 : undefined
                            }}
                        />
                    </View>
                )}
            />
            {error ? (
                <Text className="text-destructive text-xs mt-1.5 ml-0.5">{error}</Text>
            ) : null}
        </View>
    )
}
