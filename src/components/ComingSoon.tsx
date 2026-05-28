import { Text, View } from 'react-native'
import { LucideIcon } from 'lucide-react-native'
import { FadeInUp } from '@/components'

type ComingSoonProps = {
    icon: LucideIcon
    title: string
    description?: string
}

export const ComingSoon = ({ icon: Icon, title, description }: ComingSoonProps) => (
    <View className="flex-1 items-center justify-center px-8 bg-background">
        <FadeInUp index={0} className="items-center">
            <View
                className="w-16 h-16 rounded-2xl items-center justify-center mb-4"
                style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.12)' }}
            >
                <Icon size={30} color="hsl(217, 91%, 50%)" strokeWidth={1.8} />
            </View>
            <Text className="text-foreground text-lg font-bold" style={{ letterSpacing: -0.3 }}>
                {title}
            </Text>
            <Text className="text-muted-foreground text-sm text-center mt-1.5">
                {description ?? 'Esta sección estará disponible próximamente.'}
            </Text>
            <View
                className="mt-4 rounded-full px-3 py-1"
                style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.10)' }}
            >
                <Text className="text-primary text-xs font-semibold">Próximamente</Text>
            </View>
        </FadeInUp>
    </View>
)
