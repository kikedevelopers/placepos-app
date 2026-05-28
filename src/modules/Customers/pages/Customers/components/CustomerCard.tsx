import { Pressable, Text, View } from 'react-native'
import { Building2, ChevronRight, User } from 'lucide-react-native'
import { Customer } from '@/api/requests/customers'

export const CustomerCard = ({
    customer,
    onPress
}: {
    customer: Customer
    onPress: () => void
}) => {
    const isCompany = customer.person_type === 'COMPANY'
    const Icon = isCompany ? Building2 : User
    const meta = [customer.doc_number || 'Sin documento', customer.phone].filter(Boolean).join(' · ')

    return (
        <Pressable onPress={onPress} className="flex-1 active:opacity-90 active:scale-[0.99]">
            <View
                className="bg-card rounded-2xl border border-border p-4 flex-row items-center gap-3"
                style={{
                    shadowColor: 'hsl(222, 47%, 11%)',
                    shadowOpacity: 0.04,
                    shadowRadius: 10,
                    shadowOffset: { width: 0, height: 4 },
                    elevation: 2
                }}
            >
                <View
                    className="w-11 h-11 rounded-full items-center justify-center"
                    style={{
                        backgroundColor: isCompany
                            ? 'hsla(258, 80%, 60%, 0.12)'
                            : 'hsla(217, 91%, 50%, 0.12)'
                    }}
                >
                    <Icon
                        size={20}
                        color={isCompany ? 'hsl(258, 80%, 60%)' : 'hsl(217, 91%, 50%)'}
                        strokeWidth={2}
                    />
                </View>
                <View className="flex-1">
                    <Text className="text-foreground text-sm font-semibold" numberOfLines={1}>
                        {customer.name}
                    </Text>
                    <Text className="text-muted-foreground text-[11px] mt-0.5" numberOfLines={1}>
                        {meta}
                    </Text>
                    {customer.email ? (
                        <Text className="text-muted-foreground/70 text-[11px]" numberOfLines={1}>
                            {customer.email}
                        </Text>
                    ) : null}
                </View>
                <ChevronRight size={18} color="hsl(215, 16%, 60%)" />
            </View>
        </Pressable>
    )
}
