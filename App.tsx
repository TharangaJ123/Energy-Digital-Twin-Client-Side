/// <reference path="./nativewind-env.d.ts" />
import './global.css';
import React, { useEffect, useState } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { store } from './src/store/store';
import { useAppSelector, useAppDispatch } from './src/store/hooks';
import { setProjectName } from './src/store/slices/appSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';

function MainContent() {
  const projectName = useAppSelector((state) => state.app.projectName);
  const dispatch = useAppDispatch();
  const [storedNotes, setStoredNotes] = useState<string>('Loading...');

  useEffect(() => {
    // Demonstrate AsyncStorage
    const loadStorage = async () => {
      try {
        const val = await AsyncStorage.getItem('@twin_test_key');
        if (!val) {
          await AsyncStorage.setItem('@twin_test_key', 'Async Storage is working!');
          setStoredNotes('Async Storage is working!');
        } else {
          setStoredNotes(val);
        }
      } catch (e) {
        setStoredNotes('Failed to load storage');
      }
    };
    loadStorage();
  }, []);

  return (
    <View className="flex-1 items-center justify-center bg-slate-900 p-6">
      <StatusBar style="light" />
      <View className="bg-slate-800 p-6 rounded-2xl border border-slate-700 w-full max-w-sm shadow-xl items-center">
        <Text className="text-emerald-400 font-bold text-xl mb-2">⚡ Energy Digital Twin</Text>
        <Text className="text-white text-base font-semibold mb-4 text-center">{projectName}</Text>
        
        <View className="bg-slate-900/50 p-3 rounded-lg w-full mb-4 border border-slate-700/50">
          <Text className="text-slate-400 text-xs mb-1">AsyncStorage Test:</Text>
          <Text className="text-slate-200 text-sm font-mono">{storedNotes}</Text>
        </View>

        <TouchableOpacity 
          className="bg-emerald-500 active:bg-emerald-700 px-4 py-3 rounded-xl w-full items-center shadow-lg"
          onPress={() => dispatch(setProjectName(projectName + ' 🚀'))}
        >
          <Text className="text-slate-950 font-bold text-sm">Test Redux Action</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <MainContent />
    </Provider>
  );
}
