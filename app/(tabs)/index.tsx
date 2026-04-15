import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useRouter } from 'expo-router'; // Dodajemy useRouter
import React, { useCallback, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../constants/globalStyles';

export default function HomeScreen() {
  const [user, setUser] = useState('');
  const [recentConfigs, setRecentConfigs] = useState<any[]>([]);
  const router = useRouter(); // Inicjalizacja routera

  const getUserKey = (name: string) => `configs_${name.trim().toLowerCase()}`;

  const loadDashboardData = async () => {
    try {
      const name = await AsyncStorage.getItem('username');
      if (name) {
        setUser(name);
        const userKey = getUserKey(name);
        const saved = await AsyncStorage.getItem(userKey);
        if (saved) {
          const allConfigs = JSON.parse(saved);
          const latest = [...allConfigs].reverse().slice(0, 3);
          setRecentConfigs(latest);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  useFocusEffect(useCallback(() => { loadDashboardData(); }, []));

  return (
    <View style={[globalStyles.container, globalStyles.safeArea]}>
      <View style={globalStyles.headerMain}>
        <Text style={globalStyles.headerText}>Cześć {user}!</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={[globalStyles.whiteText, { fontSize: 20, fontWeight: 'bold', marginBottom: 15 }]}>
          Ostatnie konfiguracje:
        </Text>

        {recentConfigs.length > 0 ? (
          recentConfigs.map((config) => (
            <TouchableOpacity 
              key={config.id} 
              style={[globalStyles.configCard, { marginBottom: 15 }]}
              // Nawigacja do zakładki configs z parametrem ID
              onPress={() => router.push({ pathname: '/configs', params: { openId: config.id } })}
            >
              <View style={globalStyles.configHeader}>
                <Text style={globalStyles.configTitle}>{config.title}</Text>
                <MaterialCommunityIcons name="chevron-right" size={24} color={colors.primary} />
              </View>
              <View style={{ flexDirection: 'row', marginTop: 5 }}>
                {config.parts.slice(0, 5).map((part: any, idx: number) => (
                  <MaterialCommunityIcons key={idx} name={part.icon} size={20} color={colors.primary} style={{ marginRight: 5 }} />
                ))}
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={globalStyles.emptyState}>
            <Text style={globalStyles.whiteText}>Brak zestawów.</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}