import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, Dimensions, TouchableOpacity } from 'react-native';
import { LineChart, ContributionGraph, ProgressChart } from 'react-native-chart-kit';
import { storage } from '../storage/storage';
import { colors } from '../utils/colors';
import { getBadge } from '../utils/badges';

const screenWidth = Dimensions.get('window').width;

export default function TaskDetailScreen({ route, navigation }) {
    const { task: initialTask } = route.params;
    const [task, setTask] = useState(initialTask);
    const [history, setHistory] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const allTasks = await storage.getTasks();
        const currentTask = allTasks.find(t => t.taskId === initialTask.taskId);
        if (currentTask) setTask(currentTask);

        const allHistory = await storage.getHistory();
        setHistory(allHistory.filter(h => h.taskId === initialTask.taskId));
    };

    const handleDelete = () => {
        Alert.alert(
            "Delete Streak",
            "Are you sure you want to delete this streak? All history will be lost.",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        await storage.deleteTask(task.taskId);
                        navigation.goBack();
                    }
                }
            ]
        );
    };

    const handleReset = async () => {
        await storage.resetStreak(task.taskId);
        loadData();
    };

    // Prepare Chart Data
    // Contribution Graph
    const contributionData = history.map(h => ({ date: h.date, count: 1 }));

    // Weekly Line Chart
    const getLast7Days = () => {
        const dates = [];
        const data = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];
            dates.push(d.toLocaleDateString(undefined, { weekday: 'short' }));
            const completed = history.some(h => h.date === dateStr);
            data.push(completed ? 1 : 0);
        }
        return { labels: dates, data };
    };
    const weeklyData = getLast7Days();

    // Monthly Progress
    const getMonthlyProgress = () => {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        let completedCount = 0;
        history.forEach(h => {
            const d = new Date(h.date);
            if (d.getFullYear() === year && d.getMonth() === month) {
                completedCount++;
            }
        });

        return completedCount / daysInMonth;
    };
    const monthlyProgress = getMonthlyProgress();

    const chartConfig = {
        backgroundGradientFrom: colors.white,
        backgroundGradientTo: colors.white,
        color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
        strokeWidth: 2,
        barPercentage: 0.5,
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>{task.taskName}</Text>
                <View style={styles.badgeRow}>
                    <Text style={styles.streak}>🔥 {task.streakCount} Days</Text>
                    <Text style={styles.badge}>{getBadge(task.streakCount)}</Text>
                </View>
            </View>

            <View style={styles.statsContainer}>
                <View style={styles.chartWrapper}>
                    <Text style={styles.chartTitle}>Monthly Goal</Text>
                    <ProgressChart
                        data={{
                            labels: ["Prog"],
                            data: [monthlyProgress]
                        }}
                        width={screenWidth / 2 - 40}
                        height={120}
                        strokeWidth={8}
                        radius={28}
                        chartConfig={{
                            ...chartConfig,
                            color: (opacity = 1) => `rgba(58, 134, 255, ${opacity})`, // Blue
                        }}
                        hideLegend={true}
                    />
                    <Text style={styles.percentage}>{(monthlyProgress * 100).toFixed(0)}%</Text>
                </View>
                <View style={styles.chartWrapper}>
                    <Text style={styles.chartTitle}>Current Streak</Text>
                    {/* Placeholder for visual balance or another stat */}
                    <Text style={styles.bigStat}>{task.streakCount}</Text>
                    <Text style={styles.statLabel}>Days</Text>
                </View>
            </View>

            <View style={styles.chartContainer}>
                <Text style={styles.sectionTitle}>Weekly Activity</Text>
                <LineChart
                    data={{
                        labels: weeklyData.labels,
                        datasets: [{ data: weeklyData.data }]
                    }}
                    width={screenWidth - 32}
                    height={200}
                    chartConfig={chartConfig}
                    bezier
                    style={styles.chart}
                    fromZero
                    yAxisLabel=""
                    yAxisSuffix=""
                    segments={2}
                    withInnerLines={false}
                />
            </View>

            <View style={styles.chartContainer}>
                <Text style={styles.sectionTitle}>Heatmap (History)</Text>
                <ContributionGraph
                    values={contributionData}
                    endDate={new Date()}
                    numDays={90}
                    width={screenWidth - 32}
                    height={200}
                    chartConfig={chartConfig}
                    style={styles.chart}
                />
            </View>

            <View style={styles.actions}>
                <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('EditTask', { task })}>
                    <Text style={styles.actionText}>Edit Name</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton} onPress={handleReset}>
                    <Text style={styles.actionText}>Reset Streak</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionButton, styles.deleteButton]} onPress={handleDelete}>
                    <Text style={styles.deleteText}>Delete</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 16,
    },
    header: {
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.text,
    },
    badgeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    streak: {
        fontSize: 20,
        color: colors.accent,
        fontWeight: 'bold',
        marginRight: 10,
    },
    badge: {
        fontSize: 16,
        color: colors.textLight,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    chartWrapper: {
        width: (screenWidth / 2) - 24,
        backgroundColor: colors.white,
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
    },
    chartTitle: {
        fontSize: 14,
        color: colors.textLight,
        marginBottom: 8,
    },
    percentage: {
        position: 'absolute',
        fontWeight: 'bold',
        fontSize: 14,
        top: 66, // Approx center hack
    },
    bigStat: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.primary,
    },
    statLabel: {
        color: colors.textLight,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
        color: colors.text,
    },
    chartContainer: {
        marginBottom: 24,
        backgroundColor: colors.white,
        borderRadius: 16,
        padding: 16,
        elevation: 2,
    },
    chart: {
        borderRadius: 16,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 0,
        marginBottom: 40,
    },
    actionButton: {
        padding: 12,
        alignItems: 'center',
    },
    actionText: {
        color: colors.secondary,
        fontSize: 16,
        fontWeight: '600',
    },
    deleteButton: {
        backgroundColor: '#FFEBEE',
        borderRadius: 8,
    },
    deleteText: {
        color: colors.danger,
        fontSize: 16,
        fontWeight: 'bold',
    }
});
