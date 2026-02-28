import React from 'react'
import { View, Text, StyleSheet } from 'react-native'

export default function PerfilScreen() {
  return (
    <View style={styles.container}>
      
      <Text style={styles.titulo}>Información del perfil</Text>

      <View style={styles.seccion}>
        <Text>Michael Arteaga</Text>
        <Text>revision</Text>
        <Text>Autorización de uso de datos</Text>
      </View>

      <Text style={styles.titulo}>Información de contacto</Text>

      <View style={styles.seccion}>
        <Text>xxxxxxxxxx:</Text>
        <Text>Correo electrónico:</Text>
      </View>

    </View>
  )
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:20 },
  titulo:{ fontSize:18, fontWeight:'bold', marginTop:15 },
  seccion:{
    backgroundColor:'#f2f2f2',
    padding:15,
    borderRadius:10,
    marginTop:10
  }
})

