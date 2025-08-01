import React from "react";
import { StyleSheet, View } from "react-native";

export const Posicion3 = () => {
    return(
        <View style={styles.container}>
            <View style={styles.boxMorado}></View>
            <View style={styles.boxOrange}></View>
            <View style={styles.boxAzul}></View>
        </View>
    )
}
const styles = StyleSheet.create({
    container:{
        //flex: 1,
         height: 400,
        width: 400,
        backgroundColor: "#83AAD6",
        //justifyContent: "center",
        //alignItems: "center",
    },
    boxMorado: {
        backgroundColor: "purple",
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: "white",
        position: "absolute",
        // top: 0,
        //bottom: 10,
       top: 50,
       right: 150,
    },
    boxAzul: {
        backgroundColor: "blue",
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: "white",
        position: "absolute",
        bottom: 50,
        right: 150,

        
       
    },
    boxOrange:{
        backgroundColor: "orange",
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: "white",
        position: "absolute",
        justifyContent: "center",
        alignItems: "center",
        top: 150,
        left: 250,
    }

})