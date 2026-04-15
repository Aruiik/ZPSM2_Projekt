import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { globalStyles } from './constants/globalStyles';

export default function SetupScreen() {
  const [name, setName] = useState('');
  const router = useRouter();

  const handleSave = async () => {
    if (name.trim().length < 3) {
      Alert.alert('Błąd', 'Pseudonim musi mieć co najmniej 3 znaki.');
      return;
    }
    await AsyncStorage.setItem('username', name.trim());
    router.replace('/(tabs)');
  };

  return (
    <View style={globalStyles.centeredContainer}>
      <Text style={globalStyles.headerTitle}>PC Upgrade Advisor</Text>
      <Text style={[globalStyles.whiteText, { marginBottom: 20 }]}>Podaj swój pseudonim, aby zacząć:</Text>
      <TextInput
        style={globalStyles.input}
        placeholder="Np. MasterRace99"
        value={name}
        onChangeText={setName}
      />
      <TouchableOpacity style={globalStyles.buttonPrimary} onPress={handleSave}>
        <Text style={globalStyles.buttonText}>ZAPISZ I KONTYNUUJ</Text>
      </TouchableOpacity>
    </View>
  );
}