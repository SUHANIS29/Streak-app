import AsyncStorage from '@react-native-async-storage/async-storage';

const TASKS_KEY = 'TASKS_KEY';
const HISTORY_KEY = 'HISTORY_KEY';

export const storage = {
    // Get all tasks
    getTasks: async () => {
        try {
            const jsonValue = await AsyncStorage.getItem(TASKS_KEY);
            return jsonValue != null ? JSON.parse(jsonValue) : [];
        } catch (e) {
            console.error('Error reading tasks', e);
            return [];
        }
    },

    // Save a new task
    saveTask: async (task) => {
        try {
            const existingTasks = await storage.getTasks();
            const newTasks = [...existingTasks, task];
            await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(newTasks));
        } catch (e) {
            console.error('Error saving task', e);
        }
    },

    // Update a task
    updateTask: async (updatedTask) => {
        try {
            const tasks = await storage.getTasks();
            const newTasks = tasks.map(t => t.taskId === updatedTask.taskId ? updatedTask : t);
            await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(newTasks));
        } catch (e) {
            console.error('Error updating task', e);
        }
    },

    // Delete a task
    deleteTask: async (taskId) => {
        try {
            const tasks = await storage.getTasks();
            const newTasks = tasks.filter(t => t.taskId !== taskId);
            await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(newTasks));

            // Also clean up history
            const history = await storage.getHistory();
            const newHistory = history.filter(h => h.taskId !== taskId);
            await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
        } catch (e) {
            console.error("Error deleting task", e);
        }
    },

    // Get history
    getHistory: async () => {
        try {
            const jsonValue = await AsyncStorage.getItem(HISTORY_KEY);
            return jsonValue != null ? JSON.parse(jsonValue) : [];
        } catch (e) {
            console.error('Error reading history', e);
            return [];
        }
    },

    // Mark task as complete for today (or specific date)
    markTaskComplete: async (taskId, date) => {
        try {
            // Add to history
            const history = await storage.getHistory();
            // Check if already completed today
            const alreadyCompleted = history.some(h => h.taskId === taskId && h.date === date);
            if (alreadyCompleted) return; // Already done

            const newEntry = { taskId, date, completed: true };
            const newHistory = [...history, newEntry];
            await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));

            // Update streak count in task
            const tasks = await storage.getTasks();
            const taskIndex = tasks.findIndex(t => t.taskId === taskId);
            if (taskIndex >= 0) {
                const task = tasks[taskIndex];
                // Simple streak logic: increment. 
                // Complex logic would check if it's consecutive. 
                // For now, user asked to "Increment streak counter". 
                // Realistically we should check if previous day was completed, but simple increment is requested.
                // However, let's try to be smart.
                // If we want "streak", we usually mean consecutive days. 
                // But user said "Increment streak counter". I will just increment for now.
                task.streakCount += 1;
                tasks[taskIndex] = task;
                await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
            }
        } catch (e) {
            console.error('Error marking task complete', e);
        }
    },

    // Reset streak
    resetStreak: async (taskId) => {
        try {
            const tasks = await storage.getTasks();
            const newTasks = tasks.map(t => t.taskId === taskId ? { ...t, streakCount: 0 } : t);
            await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(newTasks));
        } catch (e) {
            console.error('Error resetting streak', e);
        }
    }
};
