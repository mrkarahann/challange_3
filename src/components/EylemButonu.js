import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

export default function EylemButonu({ yazi, onPress, stiller, devreDisi = false }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={devreDisi}
      style={[stiller.buton, devreDisi && stiller.butonDevreDisi]}
    >
      <Text style={stiller.butonYazisi}>{yazi}</Text>
    </TouchableOpacity>
  );
}
