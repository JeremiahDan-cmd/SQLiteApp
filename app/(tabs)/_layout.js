import { Tabs, router } from 'expo-router';
import { TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerStyle: {
                    backgroundColor: '#841617',
                },
                headerTintColor: '#FDF9D8',
                tabBarStyle: {
                    backgroundColor: '#841617',
                },
                tabBarActiveTintColor: '#FDF9D8',
                tabBarInactiveTintColor: '#D6C7B5',
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Sooner SQLite',
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="home"
                            size={size}
                            color={color}
                        />
                    ),
                    headerRight: () => (
                        <TouchableOpacity
                            onPress={() => router.push('/modal')}
                            style={{ marginRight: 20 }}
                        >
                            <Text
                                style={{
                                    color: '#FDF9D8',
                                    fontSize: 30,
                                }}
                            >
                                +
                            </Text>
                        </TouchableOpacity>
                    ),
                }}
            />
        </Tabs>
    );
}