import React from 'react'
import { View, Text } from 'react-native';
export const Azunto = () => {
  return (
    <View style={{ flex: 1}}>
      <Text>Numeros pares e impares</Text>
      <Text>Pares: {pares.join(', ')}</Text>
      <Text>Impares: {impares.join(', ')}</Text>
    </View>
  );
};

const numeros =[1,2,3,4,5,6,7,8,9,10,11,12,13,14];
let pares = [2,4,6,8,10,12,14];
let impares = [1,3,5,7,9,11,13];

for (let i=0; i <numeros.length; i++){
    if (numeros[i] % 2 === 0) {
        pares.push(numeros[i]);
    } else {
        impares.push(numeros[i]);
    }
}

