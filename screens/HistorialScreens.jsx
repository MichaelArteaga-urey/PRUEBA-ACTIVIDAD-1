import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Historial from '../data/Historial.json'

export default function HistorialScreens() {
  return (
    <View style={styles.container}>
        <Text>Historial de operaciones</Text>
        <FlatList
        data={Historial}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => (
            <Text style={styles.item}>{item.descripcion} - ${item.valor}</Text>
        )}
        />
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    item: {
        fontSize: 16,
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    
})