import { useState, useCallback } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';

import { router, useFocusEffect } from 'expo-router';

import {
    initializeDatabase,
    getItems,
    deleteItem,
} from '../../database';

export default function HomeScreen() {
    const [items, setItems] = useState([]);

    async function loadItems() {
        try {
            await initializeDatabase();
            const data = await getItems();
            setItems(data);
        } catch (error) {
            Alert.alert('Database Error', error.message);
        }
    }

    useFocusEffect(
        useCallback(() => {
            loadItems();
        }, [])
    );

    function handleDelete(id) {
        Alert.alert(
            'Delete Item',
            'Are you sure you want to delete this item?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await deleteItem(id);
                            await loadItems();
                        } catch (error) {
                            Alert.alert('Error', error.message);
                        }
                    },
                },
            ]
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Sooner SQLite
            </Text>

            <Text style={styles.subtitle}>
                Offline Data Storage
            </Text>

            <TouchableOpacity
                style={styles.addButton}
                onPress={() => router.push('/modal')}
            >
                <Text style={styles.buttonText}>
                    + Add New Item
                </Text>
            </TouchableOpacity>

            <FlatList
                data={items}
                keyExtractor={(item) => item.id.toString()}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>
                        No saved items. Add an item to get started!
                    </Text>
                }
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.itemName}>
                            {item.name}
                        </Text>

                        <View style={styles.buttonRow}>
                            <TouchableOpacity
                                style={styles.editButton}
                                onPress={() =>
                                    router.push({
                                        pathname: '/modal',
                                        params: {
                                            id: item.id,
                                            name: item.name,
                                        },
                                    })
                                }
                            >
                                <Text style={styles.buttonText}>
                                    Edit
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.deleteButton}
                                onPress={() => handleDelete(item.id)}
                            >
                                <Text style={styles.deleteText}>
                                    Delete
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FDF9D8',
        padding: 20,
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#841617',
        textAlign: 'center',
        marginTop: 15,
    },
    subtitle: {
        fontSize: 16,
        color: '#841617',
        textAlign: 'center',
        marginBottom: 25,
    },
    addButton: {
        backgroundColor: '#841617',
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        alignItems: 'center',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderColor: '#841617',
        borderWidth: 1,
        borderRadius: 10,
        padding: 15,
        marginBottom: 12,
    },
    itemName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#841617',
        marginBottom: 12,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 10,
    },
    editButton: {
        backgroundColor: '#841617',
        padding: 10,
        borderRadius: 6,
        minWidth: 75,
        alignItems: 'center',
    },
    deleteButton: {
        backgroundColor: '#FDF9D8',
        borderColor: '#841617',
        borderWidth: 1,
        padding: 10,
        borderRadius: 6,
        minWidth: 75,
        alignItems: 'center',
    },
    buttonText: {
        color: '#FDF9D8',
        fontWeight: 'bold',
        fontSize: 16,
    },
    deleteText: {
        color: '#841617',
        fontWeight: 'bold',
        fontSize: 16,
    },
    emptyText: {
        textAlign: 'center',
        color: '#841617',
        marginTop: 30,
        fontSize: 16,
    },
});