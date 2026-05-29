import { ReactNode } from 'react'
import { Text, View } from 'react-native'
import { LucideIcon } from 'lucide-react-native'

type InfoSectionProps = {
    title: string
    icon: LucideIcon
    iconColor: string
    iconBg: string
    trailing?: ReactNode
    children: ReactNode
}

/** Tarjeta de sección del TicketViewer: encabezado con ícono + contenido. */
export const InfoSection = ({
    title,
    icon: Icon,
    iconColor,
    iconBg,
    trailing,
    children
}: InfoSectionProps) => (
    <View className="bg-card rounded-2xl border border-border p-4">
        <View className="flex-row items-center gap-2.5 mb-3">
            <View
                className="h-8 w-8 rounded-xl items-center justify-center"
                style={{ backgroundColor: iconBg }}
            >
                <Icon size={16} color={iconColor} strokeWidth={2.2} />
            </View>
            <Text className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex-1">
                {title}
            </Text>
            {trailing}
        </View>
        {children}
    </View>
)
