import { DimensionValue, StyleSheet, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'

type OrbProps = {
    size: number
    color: string
    top?: DimensionValue
    bottom?: DimensionValue
    left?: DimensionValue
    right?: DimensionValue
}

/**
 * Backdrop premium del Login: gradiente base claro + sheen azul diagonal y tres
 * orbes `primary` de muy baja opacidad que simulan un mesh-gradient. El glow vive
 * en azul porque el `--primary` del tema es azul (hsl 217 91% 50%). Se evita
 * BlurView en los orbes (coste alto en Android/web); el blur real solo va en la card.
 */
const Orb = ({ size, color, top, bottom, left, right }: OrbProps) => (
    <View
        style={{
            position: 'absolute',
            width: size,
            height: size,
            borderRadius: 999,
            backgroundColor: color,
            top,
            bottom,
            left,
            right
        }}
    />
)

export const AuroraBackground = () => {
    return (
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
            <LinearGradient
                colors={['hsl(210, 45%, 98%)', 'hsl(0, 0%, 100%)', 'hsl(214, 48%, 97%)']}
                locations={[0, 0.55, 1]}
                start={{ x: 0, y: 0 }}
                end={{ x: 0.6, y: 1 }}
                style={StyleSheet.absoluteFill}
            />

            <LinearGradient
                colors={['hsla(217, 91%, 50%, 0.07)', 'transparent', 'hsla(213, 94%, 55%, 0.06)']}
                locations={[0, 0.5, 1]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
            />

            <Orb size={420} color="hsla(217, 91%, 50%, 0.10)" top={-100} left={-80} />
            <Orb size={280} color="hsla(213, 94%, 58%, 0.09)" top="5%" right={-90} />
            <Orb size={340} color="hsla(217, 91%, 50%, 0.06)" bottom="3%" left="16%" />
        </View>
    )
}
