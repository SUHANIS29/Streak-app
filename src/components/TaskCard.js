import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../utils/colors';
import { getBadge } from '../utils/badges';

export const TaskCard = ({ task, isCompletedToday, onMarkComplete, onPress }) => {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <View style={styles.infoContainer}>
                <Text style={styles.taskName}>{task.taskName}</Text>
                <View style={styles.statsRow}>
                    <Text style={styles.streakCount}>🔥 {task.streakCount}</Text>
                    <Text style={styles.badge}>{getBadge(task.streakCount)}</Text>
                </View>
            </View>

            <TouchableOpacity
                style={[styles.button, isCompletedToday && styles.buttonDisabled]}
                onPress={onMarkComplete}
                disabled={isCompletedToday}
            >
                <Text style={styles.buttonText}>
                    {isCompletedToday ? "Done ✅" : "Mark Done"}
                </Text>
            </TouchableOpacity>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: 16,
        marginVertical: 8,
        marginHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        elevation: 3, // Android shadow
        shadowColor: '#000', // iOS shadow
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    infoContainer: {
        flex: 1,
    },
    taskName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 4,
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    streakCount: {
        fontSize: 16,
        color: colors.accent,
        fontWeight: 'bold',
        marginRight: 10,
    },
    badge: {
        fontSize: 14,
        color: colors.textLight,
    },
    button: {
        backgroundColor: colors.primary, // Gradient placeholder
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 20,
    },
    buttonDisabled: {
        backgroundColor: colors.border,
    },
    buttonText: {
        color: colors.white,
        fontWeight: '600',
        fontSize: 14,
    },
});
