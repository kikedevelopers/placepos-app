import { Pressable, StyleSheet, Text, View } from 'react-native'
import { GlassView } from 'expo-glass-effect'
import { SUPPORTS_LIQUID_GLASS } from '@/hooks/useLiquidGlass'

type SegmentedTabsProps = {
    tabs: string[]
    value: number
    onChange: (index: number) => void
}

const TabLabel = ({ label, active }: { label: string; active: boolean }) => (
    <Text
        className={`text-xs font-semibold ${active ? 'text-foreground' : 'text-muted-foreground'}`}
        numberOfLines={1}
    >
        {label}
    </Text>
)

/** Variante iOS 26: el thumb activo es un GlassView nativo (liquid glass). */
const GlassSegmentedTabs = ({ tabs, value, onChange }: SegmentedTabsProps) => (
    <View
        className="flex-row rounded-full p-1"
        style={{ backgroundColor: 'rgba(120, 120, 128, 0.12)' }}
    >
        {tabs.map((tab, index) => {
            const active = index === value
            return (
                <Pressable
                    key={tab}
                    onPress={() => onChange(index)}
                    className="flex-1 active:opacity-80"
                >
                    <View className="items-center justify-center py-2 rounded-full overflow-hidden">
                        {active ? (
                            <GlassView
                                glassEffectStyle="regular"
                                isInteractive
                                style={StyleSheet.absoluteFill}
                            />
                        ) : null}
                        <TabLabel label={tab} active={active} />
                    </View>
                </Pressable>
            )
        })}
    </View>
)

/** Variante clásica (Android / iOS sin liquid glass): thumb con bg-card + sombra. */
const ClassicSegmentedTabs = ({ tabs, value, onChange }: SegmentedTabsProps) => (
    <View className="flex-row bg-secondary rounded-full p-1">
        {tabs.map((tab, index) => {
            const active = index === value
            return (
                <Pressable
                    key={tab}
                    onPress={() => onChange(index)}
                    className="flex-1 active:opacity-80"
                >
                    <View
                        className={`items-center justify-center py-2 rounded-full ${active ? 'bg-card' : ''}`}
                        style={
                            active
                                ? {
                                      shadowColor: 'hsl(222, 47%, 11%)',
                                      shadowOpacity: 0.08,
                                      shadowRadius: 6,
                                      shadowOffset: { width: 0, height: 2 },
                                      elevation: 2
                                  }
                                : undefined
                        }
                    >
                        <TabLabel label={tab} active={active} />
                    </View>
                </Pressable>
            )
        })}
    </View>
)

export const SegmentedTabs = (props: SegmentedTabsProps) =>
    SUPPORTS_LIQUID_GLASS ? <GlassSegmentedTabs {...props} /> : <ClassicSegmentedTabs {...props} />
