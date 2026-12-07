import { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';

import { router, useLocalSearchParams } from 'expo-router';

import {
    initializeDatabase,
    addItem,
    updateItem,
} from '../database';

export default function ModalScreen() {
    const params = useLocalSearchParams();
    const [name, setName] = useState(params.name || '');
    const [saving, setSaving] = useState(false);

    const isEditing = Boolean(params.id);

    async function handleSave() {
        if (name.trim() === '') {
            Alert.alert('Required', 'Please enter an item name.');
            return;
        }

        setSaving(true);

        try {
            await initializeDatabase();

            if (isEditing) {
                await updateItem(Number(params.id), name.trim());
            } else {
                await addItem(name.trim());
            }

            router.back();
        } catch (error) {
            Alert.alert('Database Error', error.message);
        } finally {
            setSaving(false);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                {isEditing ? 'Edit Item' : 'Add New Item'}
            </Text>

            <Text style={styles.label}>Item Name</Text>

            <TextInput
                style={styles.input}
                placeholder="Enter item name"
                placeholderTextColor="#777777"
                value={name}
                onChangeText={setName}
            />

            <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSave}
                disabled={saving}
            >
                <Text style={styles.buttonText}>
                    {saving ? 'Saving...' :
                        isEditing ? 'Update Item' : 'Save Item'}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => router.back()}
            >
                <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FDF9D8',
        padding: 25,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#841617',
        textAlign: 'center',
        marginBottom: 30,
    },
    label: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#841617',
        marginBottom: 10,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderColor: '#841617',
        borderWidth: 1,
        borderRadius: 8,
        padding: 15,
        fontSize: 18,
        color: '#333333',
        marginBottom: 20,
    },
    saveButton: {
        backgroundColor: '#841617',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 15,
    },
    buttonText: {
        color: '#FDF9D8',
        fontSize: 18,
        fontWeight: 'bold',
    },
    cancelButton: {
        borderColor: '#841617',
        borderWidth: 1,
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
    },
    cancelText: {
        color: '#841617',
        fontSize: 18,
        fontWeight: 'bold',
    },
});