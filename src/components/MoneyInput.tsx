import { useState } from 'react'
import { Text, View } from 'react-native'
import CurrencyInput from 'react-native-currency-input'

const BORDER = 'hsla(214, 32%, 89%, 0.9)'
const FOCUS = 'hsl(217, 91%, 50%)'
const ERROR = 'hsl(0, 84%, 55%)'

type MoneyInputProps = {
    value: number | null
    onChangeValue: (value: number | null) => void
    label?: string
    prefix?: string
    precision?: number
    placeholder?: string
    error?: string
    onBlur?: () => void
}

/**
 * Input con formato (miles/decimales es-CO) basado en react-native-currency-input,
 * equivalente al NumericInput de placepos (react-number-format). Trabaja con un
 * `number` (no string): ideal para precios, costos y cantidades.
 */
export const MoneyInput = ({
    value,
    onChangeValue,
    label,
    prefix,
    precision = 2,
    placeholder = '0',
    error,
    onBlur
}: MoneyInputProps) => {
    const [focused, setFocused] = useState(false)
    const borderColor = error ? ERROR : focused ? FOCUS : BORDER

    return (
        <View>
            {label ? (
                <Text className="text-foreground/70 text-[13px] font-semibold mb-2 ml-0.5">
                    {label}
                </Text>
            ) : null}
            <View
                className="h-[52px] px-3.5 justify-center"
                style={{
                    borderWidth: 1.5,
                    borderColor,
                    borderRadius: 14,
                    backgroundColor: 'hsla(0, 0%, 100%, 0.7)'
                }}
            >
                <CurrencyInput
                    value={value}
                    onChangeValue={onChangeValue}
                    prefix={prefix}
                    delimiter="."
                    separator=","
                    precision={precision}
                    minValue={0}
                    placeholder={placeholder}
                    placeholderTextColor="hsl(215, 16%, 62%)"
                    selectionColor={FOCUS}
                    keyboardType="decimal-pad"
                    onFocus={() => setFocused(true)}
                    onBlur={() => {
                        setFocused(false)
                        onBlur?.()
                    }}
                    style={{ paddingVertical: 0, fontSize: 16, color: 'hsl(222, 47%, 11%)' }}
                />
            </View>
            {error ? (
                <Text className="text-destructive text-xs mt-1.5 ml-0.5">{error}</Text>
            ) : null}
        </View>
    )
}
