import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import AddStreakScreen from './src/screens/AddStreakScreen';
import TaskDetailScreen from './src/screens/TaskDetailScreen';
import EditTaskScreen from './src/screens/EditTaskScreen';
import { colors } from './src/utils/colors';

const Stack = createStackNavigator();

export default function App() {
    return (
        <SafeAreaProvider>
            <NavigationContainer>
                <Stack.Navigator
                    screenOptions={{
                        headerStyle: { backgroundColor: colors.primary },
                        headerTintColor: colors.white,
                        headerTitleStyle: { fontWeight: 'bold' },
                        cardStyle: { backgroundColor: colors.background }
                    }}
                >
                    <Stack.Screen
                        name="Home"
                        component={HomeScreen}
                        options={{ title: 'My Streaks' }}
                    />
                    <Stack.Screen
                        name="AddStreak"
                        component={AddStreakScreen}
                        options={{ title: 'New Streak' }}
                    />
                    <Stack.Screen
                        name="TaskDetail"
                        component={TaskDetailScreen}
                        options={{ title: 'Streak Details' }}
                    />
                    <Stack.Screen
                        name="EditTask"
                        component={EditTaskScreen}
                        options={{ title: 'Edit Task' }}
                    />
                </Stack.Navigator>
            </NavigationContainer>
        </SafeAreaProvider>
    );
}
