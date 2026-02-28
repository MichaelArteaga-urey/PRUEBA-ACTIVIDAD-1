import React from 'react'
import { View, Text, FlatList, TouchableOpacity, Alert, StyleSheet } from 'react-native'
import { cuentas } from '../data/Cuentas'

export default function ProductosScreen() {

  const mostrarCuenta = (item) => {
    Alert.alert(item.nombre, "Saldo: $" + item.saldo)
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cuentas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => (
          <TouchableOpacity style={styles.item} onPress={() => mostrarCuenta(item)}>
            <Text style={styles.nombre}>{item.nombre}</Text>
            <Text>{item.numero}</Text>
            <Text>${item.saldo}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
container:{ flex:1,
    padding:20 },
item:{ backgroundColor:'#eee',
    padding:15,
    marginBottom:10, 
    borderRadius:8 },
nombre:{
    fontSize:18,
    fontWeight:'bold'
}
})