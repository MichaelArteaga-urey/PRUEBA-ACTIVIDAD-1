import { StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native'
import React from 'react'


export default function InicioScreens() {
  return (
    <View style={styles.container}>
{/* //imagen desde una url */}
        <Image source={{uri:"https://th.bing.com/th/id/R.f12186122b0525c26584b02793b6de5d?rik=Ms3CT5gprOMVxQ&riu=http%3a%2f%2fwww.brandemia.org%2fsites%2fdefault%2ffiles%2finline%2fimages%2flogo_banco_pichincha_portada.jpg&ehk=Sb7VeHGEh1%2fLbPHadsld6i93GA0JOgDs55FHzMdT%2bQc%3d&risl=&pid=ImgRaw&r=0" }} style={styles.image} />
        

        <View>
        <Text style={styles.titulo}>
            Mis productos
        </Text>
        <Text style={styles.descripcion}>
            Principal
        </Text>
        <Text></Text>
        <TouchableOpacity style={styles.boton} onPress={() => alert("Cuentas")}>
        <Text style={styles.botonTexto}>Ver todas mis cuentas</Text>
        </TouchableOpacity>
        </View>

        <Text>Operaciones</Text>
        <View style={styles.operacionesContainer}>
        <Image source={{uri:"https://tse2.mm.bing.net/th/id/OIP.k7QJxIBIQaXDOQkZBE4kBgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"}} style={styles.icono}/>
        <Image source={{uri:"https://static.vecteezy.com/system/resources/previews/016/379/423/non_2x/accounts-payable-icon-design-free-vector.jpg"}} style={styles.icono}/>
        <Image source={{uri:"https://tse1.mm.bing.net/th/id/OIP.-WdMrPdB00pkKu1H97LImwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"}} style={styles.icono}/>
        <Image source={{uri:"https://tse4.mm.bing.net/th/id/OIP.6uK41DC4yxzlx_VPFmcrJwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"}} style={styles.icono}/>
        </View>

    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
    },
    image: {        
        width: 300,
        height: 200,
      
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 20,
    },
    descripcion: {
        fontSize: 16,   
        color: '#666',
        marginBottom: 20,
    },
    icono: {
        width: 60,
        height: 60,
    },
operacionesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 20,
    }
})