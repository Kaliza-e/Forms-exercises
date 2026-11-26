import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView } from 'react-native';

// Returns an object with one error message for every invalid field
const validate = (f) => {
  const e = {};
  if (f.name.trim() === '') e.name = 'Full name is required';
  if (f.email.trim() === '') e.email = 'Email is required';
  else if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Email address is invalid';
  if (f.phone.trim() === '') e.phone = 'Phone is required';
  else if (!/^\+?[0-9]{9,15}$/.test(f.phone.replace(/[\s-]/g, ''))) e.phone = 'Phone number is invalid';
  if (f.org.trim() === '') e.org = 'Organization is required';
  if (f.job.trim() === '') e.job = 'Job title is required';
  if (f.type !== 'Physical' && f.type !== 'Virtual') e.type = 'Attendance type must be Physical or Virtual';
  if (!Number.isInteger(Number(f.days)) || Number(f.days) < 1 || Number(f.days) > 3 || f.days === '') e.days = 'Number of days must be between 1 and 3';
  return e;
};

export default function Ex7Event() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', org: '', job: '', type: '', days: '', diet: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    const e = validate(form);
    setErrors(e);
    // Submit only when there are no errors
    if (Object.keys(e).length === 0) setMessage('Registration Successful!');
    else setMessage('');
  };

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Tech Conference Registration</Text>
      {message !== '' && <Text style={{ color: 'green', marginVertical: 10 }}>{message}</Text>}

      <Text>Full Name</Text>
      <TextInput style={s.input} value={form.name} onChangeText={(text) => setForm({ ...form, name: text })} />
      <Text style={s.error}>{errors.name}</Text>

      <Text>Email</Text>
      <TextInput style={s.input} value={form.email} onChangeText={(text) => setForm({ ...form, email: text })} keyboardType="email-address" autoCapitalize="none" />
      <Text style={s.error}>{errors.email}</Text>

      <Text>Phone</Text>
      <TextInput style={s.input} value={form.phone} onChangeText={(text) => setForm({ ...form, phone: text })} keyboardType="phone-pad" />
      <Text style={s.error}>{errors.phone}</Text>

      <Text>Organization</Text>
      <TextInput style={s.input} value={form.org} onChangeText={(text) => setForm({ ...form, org: text })} />
      <Text style={s.error}>{errors.org}</Text>

      <Text>Job Title</Text>
      <TextInput style={s.input} value={form.job} onChangeText={(text) => setForm({ ...form, job: text })} />
      <Text style={s.error}>{errors.job}</Text>

      <Text>Attendance Type (Physical or Virtual)</Text>
      <TextInput style={s.input} value={form.type} onChangeText={(text) => setForm({ ...form, type: text })} />
      <Text style={s.error}>{errors.type}</Text>

      <Text>Number of Days (1-3)</Text>
      <TextInput style={s.input} value={form.days} onChangeText={(text) => setForm({ ...form, days: text })} keyboardType="numeric" />
      <Text style={s.error}>{errors.days}</Text>

      <Text>Dietary Requirement (optional)</Text>
      <TextInput style={s.input} value={form.diet} onChangeText={(text) => setForm({ ...form, diet: text })} />
      <Text style={s.error}>{errors.diet}</Text>

      <Button title="Submit" onPress={handleSubmit} />
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const s = {
  input: { borderWidth: 1, borderColor: 'gray', padding: 8, marginTop: 4, borderRadius: 4 },
  error: { color: 'red', marginBottom: 8 },
};
