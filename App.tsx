//COMPONENTE REACT NATIVE
//rafc + tab
import React from 'react';
import { View, Text,} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Posicion1 } from './src/screens/Posicion1';
import { Posicion2 } from './src/screens/Posicion2';
import { Posicion3 } from './src/screens/Posicion3';
import { Posicion4 } from './src/screens/Poscion4';
import { Posicion5 } from './src/screens/Posicion5';
import { Azunto } from './src/screens/Azunto';


 
const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Azunto/>
      {/* <Posicion1 />
      <Posicion2/>
      <Posicion3/>
      <Posicion4/>
      <Posicion5/> */}
     
</SafeAreaView>
  )
}
 
export default App;