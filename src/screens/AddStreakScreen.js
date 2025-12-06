import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { storage } from '../storage/storage';
import { colors } from '../utils/colors';
import { getTodayDate } from '../utils/dates';

export default function AddStreakScreen({ navigation }) {
    const [taskName, setTaskName] = useState('');

    const handleSave = async () => {
        if (!taskName.trim()) {
            Alert.alert("Error", "Please enter a task name");
            return;
        }

        const newTask = {
            taskId: Date.now().toString(), // Simple ID
            taskName: taskName.trim(),
            streakCount: 0,
            createdAt: getTodayDate(),
            goalType: 'daily'
        };

        await storage.saveTask(newTask);
        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Streak Name</Text>
            <TextInput
                style={styles.input}
                placeholder="e.g. Read 30 mins"
                value={taskName}
                onChangeText={setTaskName}
                autoFocus
            />

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Start Streak</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 20,
    },
    label: {
        fontSize: 16,
        color: colors.text,
        marginBottom: 8,
        marginTop: 20,
        fontWeight: '600',
    },
    input: {
        backgroundColor: colors.white,
        padding: 16,
        borderRadius: 8,
        fontSize: 16,
        borderWidth: 1,
        borderColor: colors.border,
        marginBottom: 32,
    },
    saveButton: {
        backgroundColor: colors.secondary,
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    saveButtonText: {
        color: colors.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
});
