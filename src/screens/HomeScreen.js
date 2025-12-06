import React, { useState, useEffect, useCallback } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, Text, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { TaskCard } from '../components/TaskCard';
import { storage } from '../storage/storage';
import { colors } from '../utils/colors';
import { getTodayDate } from '../utils/dates';

export default function HomeScreen({ navigation }) {
    const [tasks, setTasks] = useState([]);
    const [history, setHistory] = useState([]);
    const [refreshing, setRefreshing] = useState(false);

    const loadData = async () => {
        setRefreshing(true);
        const loadedTasks = await storage.getTasks();
        const loadedHistory = await storage.getHistory();
        // Sort tasks by creation or name? Default order is fine.
        setTasks(loadedTasks);
        setHistory(loadedHistory);
        setRefreshing(false);
    };

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const handleMarkComplete = async (taskId) => {
        const today = getTodayDate();
        await storage.markTaskComplete(taskId, today);
        loadData(); // Refresh UI
    };

    const isCompletedToday = (taskId) => {
        const today = getTodayDate();
        return history.some(h => h.taskId === taskId && h.date === today && h.completed);
    };

    const renderItem = ({ item }) => (
        <TaskCard
            task={item}
            isCompletedToday={isCompletedToday(item.taskId)}
            onMarkComplete={() => handleMarkComplete(item.taskId)}
            onPress={() => navigation.navigate('TaskDetail', { task: item })}
        />
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={tasks}
                renderItem={renderItem}
                keyExtractor={item => item.taskId}
                contentContainerStyle={styles.list}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={loadData} />
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No streaks yet. Start one today!</Text>
                    </View>
                }
            />

            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('AddStreak')}
            >
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    list: {
        paddingTop: 16,
        paddingBottom: 80, // Space for FAB
    },
    emptyContainer: {
        padding: 32,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
        color: colors.textLight,
    },
    fab: {
        position: 'absolute',
        right: 20,
        bottom: 20,
        backgroundColor: colors.primary,
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    fabText: {
        fontSize: 32,
        color: colors.white,
        marginTop: -4, // Adjust for optical center
    },
});
