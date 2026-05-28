import { Pressable, Text, View } from 'react-native'
import { Building2, LucideIcon, User } from 'lucide-react-native'
import { PersonType } from '@/api/requests/customers'

const OPTIONS: { id: PersonType; label: string; icon: LucideIcon }[] = [
    { id: 'INDIVIDUAL', label: 'Persona', icon: User },
    { id: 'COMPANY', label: 'Empresa', icon: Building2 }
]

const PILL_SHADOW = {
    shadowColor: 'hsl(222, 47%, 11%)',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2
}

type PersonTypeToggleProps = {
    value: PersonType
    onChange: (type: PersonType) => void
}

export const PersonTypeToggle = ({ value, onChange }: PersonTypeToggleProps) => (
    <View className="flex-row bg-secondary rounded-2xl p-1 gap-1">
        {OPTIONS.map((option) => {
            const active = value === option.id
            const Icon = option.icon
            return (
                <Pressable
                    key={option.id}
                    onPress={() => onChange(option.id)}
                    className="flex-1 active:opacity-80"
                >
                    <View
                        className={`flex-row items-center justify-center gap-2 py-2.5 rounded-xl ${active ? 'bg-card' : ''}`}
                        style={active ? PILL_SHADOW : undefined}
                    >
                        <Icon
                            size={16}
                            color={active ? 'hsl(217, 91%, 50%)' : 'hsl(215, 16%, 55%)'}
                            strokeWidth={2}
                        />
                        <Text
                            className={`text-sm font-semibold ${active ? 'text-foreground' : 'text-muted-foreground'}`}
                        >
                            {option.label}
                        </Text>
                    </View>
                </Pressable>
            )
        })}
    </View>
)
