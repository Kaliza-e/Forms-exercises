import React, { useState } from 'react';
import { SafeAreaView, View, Text, Pressable, StyleSheet, StatusBar, Platform } from 'react-native';
import Ex1 from './src/exercises/Ex1Registration';
import Ex2 from './src/exercises/Ex2Admission';
import Ex3 from './src/exercises/Ex3Transfer';
import Ex4 from './src/exercises/Ex4Appointment';
import Ex5 from './src/exercises/Ex5JobApplication';
import Ex6 from './src/exercises/Ex6Checkout';
import Ex7 from './src/exercises/Ex7Event';
import Ex8 from './src/exercises/Ex8PropertyRental';

const EXERCISES = [
  ['Exercise #1', 'User Registration Form', Ex1],
  ['Exercise #2', 'Student Admission Form', Ex2],
  ['Exercise #3', 'Online Banking Transfer Form', Ex3],
  ['Exercise #4', 'Hospital Appointment Form', Ex4],
  ['Exercise #5', 'Job Application Form', Ex5],
  ['Exercise #6', 'E-Commerce Checkout Form', Ex6],
  ['Exercise #7', 'Event Registration Form', Ex7],
  ['Exercise #8', 'Property Rental Application Form', Ex8],
];

export default function App() {
  const [i, setI] = useState(null);
  const Current = i != null ? EXERCISES[i][2] : null;
  return (
    <SafeAreaView style={s.root}>
      {Current ? (
        <>
          <Pressable onPress={() => setI(null)} style={s.back}><Text style={s.backTxt}>‹ All exercises</Text></Pressable>
          <Current key={i} />
        </>
      ) : (
        <View style={{ padding: 20 }}>
          <Text style={s.h1}>React Native Form Exercises</Text>
          {EXERCISES.map(([n, t], k) => (
            <Pressable key={n} style={s.item} onPress={() => setI(k)}>
              <Text style={s.n}>{n}</Text><Text style={s.t}>{t}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f1f5f9', paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  h1: { fontSize: 26, fontWeight: '800', marginBottom: 16 },
  item: { backgroundColor: '#fff', padding: 16, borderRadius: 10, marginBottom: 10, borderWidth: 1, borderColor: '#e2e8f0' },
  n: { color: '#2563eb', fontWeight: '700' }, t: { fontSize: 17, marginTop: 2 },
  back: { padding: 14 }, backTxt: { color: '#2563eb', fontWeight: '700', fontSize: 16 },
});
