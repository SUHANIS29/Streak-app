import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { storage } from '../storage/storage';
import { colors } from '../utils/colors';

export default function EditTaskScreen({ route, navigation }) {
    const { task } = route.params;
    const [taskName, setTaskName] = useState(task.taskName);

    const handleSave = async () => {
        if (!taskName.trim()) {
            Alert.alert("Error", "Task name cannot be empty");
            return;
        }

        const updatedTask = { ...task, taskName: taskName.trim() };
        await storage.updateTask(updatedTask);
        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Edit Task Name</Text>
            <TextInput
                style={styles.input}
                value={taskName}
                onChangeText={setTaskName}
                autoFocus
            />

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Save Changes</Text>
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
        backgroundColor: colors.primary,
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
