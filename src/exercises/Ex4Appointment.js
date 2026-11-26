import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView } from 'react-native';

// true when the text is a real date written as YYYY-MM-DD
const validDate = (text) => /^\d{4}-\d{2}-\d{2}$/.test(text) && !isNaN(new Date(text));
const startOfToday = () => new Date(new Date().toDateString());

// Returns an object with one error message for every invalid field
const validate = (f) => {
  const e = {};
  if (f.name.trim() === '') e.name = 'Patient name is required';
  if (f.phone.trim() === '') e.phone = 'Phone number is required';
  else if (!/^\+?[0-9]{9,15}$/.test(f.phone.replace(/[\s-]/g, ''))) e.phone = 'Phone number is invalid';
  if (f.email.trim() !== '' && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Email address is invalid';
  if (f.department.trim() === '') e.department = 'Department is required';
  if (f.doctor.trim() === '') e.doctor = 'Doctor is required';
  if (f.date.trim() === '') e.date = 'Appointment date is required';
  else if (!validDate(f.date)) e.date = 'Enter a valid date (YYYY-MM-DD)';
  else if (new Date(f.date) < startOfToday()) e.date = 'Appointment date cannot be in the past';
  if (f.time.trim() === '') e.time = 'Appointment time is required';
  else if (!/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(f.time)) e.time = 'Enter time as HH:MM (24 hours)';
  if (f.reason.trim() === '') e.reason = 'Reason for visit is required';
  else if (f.reason.trim().length < 10) e.reason = 'Reason must contain at least 10 characters';
  return e;
};

export default function Ex4Appointment() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', department: '', doctor: '', date: '', time: '', reason: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    const e = validate(form);
    setErrors(e);
    // Submit only when there are no errors
    if (Object.keys(e).length === 0) setMessage('Appointment requested successfully!');
    else setMessage('');
  };

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Hospital Appointment</Text>
      {message !== '' && <Text style={{ color: 'green', marginVertical: 10 }}>{message}</Text>}

      <Text>Patient Name</Text>
      <TextInput style={s.input} value={form.name} onChangeText={(text) => setForm({ ...form, name: text })} />
      <Text style={s.error}>{errors.name}</Text>

      <Text>Phone Number</Text>
      <TextInput style={s.input} value={form.phone} onChangeText={(text) => setForm({ ...form, phone: text })} keyboardType="phone-pad" />
      <Text style={s.error}>{errors.phone}</Text>

      <Text>Email (optional)</Text>
      <TextInput style={s.input} value={form.email} onChangeText={(text) => setForm({ ...form, email: text })} keyboardType="email-address" autoCapitalize="none" />
      <Text style={s.error}>{errors.email}</Text>

      <Text>Department</Text>
      <TextInput style={s.input} value={form.department} onChangeText={(text) => setForm({ ...form, department: text })} />
      <Text style={s.error}>{errors.department}</Text>

      <Text>Doctor</Text>
      <TextInput style={s.input} value={form.doctor} onChangeText={(text) => setForm({ ...form, doctor: text })} />
      <Text style={s.error}>{errors.doctor}</Text>

      <Text>Appointment Date (YYYY-MM-DD)</Text>
      <TextInput style={s.input} value={form.date} onChangeText={(text) => setForm({ ...form, date: text })} />
      <Text style={s.error}>{errors.date}</Text>

      <Text>Appointment Time (HH:MM)</Text>
      <TextInput style={s.input} value={form.time} onChangeText={(text) => setForm({ ...form, time: text })} />
      <Text style={s.error}>{errors.time}</Text>

      <Text>Reason for Visit</Text>
      <TextInput style={s.input} value={form.reason} onChangeText={(text) => setForm({ ...form, reason: text })} multiline />
      <Text style={s.error}>{errors.reason}</Text>

      <Button title="Submit" onPress={handleSubmit} />
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const s = {
  input: { borderWidth: 1, borderColor: 'gray', padding: 8, marginTop: 4, borderRadius: 4 },
  error: { color: 'red', marginBottom: 8 },
};
