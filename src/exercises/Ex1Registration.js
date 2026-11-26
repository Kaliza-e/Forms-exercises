import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView, Switch } from 'react-native';

// Returns an object with one error message for every invalid field
const validate = (f) => {
  const e = {};
  if (f.fullName.trim() === '') e.fullName = 'Full name is required';
  else if (f.fullName.trim().length < 3) e.fullName = 'Full name must contain at least 3 characters';
  if (f.email.trim() === '') e.email = 'Email is required';
  else if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Email address is invalid';
  if (f.password === '') e.password = 'Password is required';
  else if (f.password.length < 8) e.password = 'Password must contain at least 8 characters';
  if (f.confirm !== f.password || f.confirm === '') e.confirm = 'Passwords do not match';
  if (f.phone.trim() === '') e.phone = 'Phone number is required';
  else if (!/^\+?[0-9]{9,15}$/.test(f.phone.replace(/[\s-]/g, ''))) e.phone = 'Phone number is invalid';
  if (!f.terms) e.terms = 'You must accept the terms and conditions';
  return e;
};

export default function Ex1Registration() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirm: '', phone: '', terms: false });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    const e = validate(form);
    setErrors(e);
    // Submit only when there are no errors
    if (Object.keys(e).length === 0) setMessage('Registration successful! Your account has been created.');
    else setMessage('');
  };

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>User Registration</Text>
      {message !== '' && <Text style={{ color: 'green', marginVertical: 10 }}>{message}</Text>}

      <Text>Full Name</Text>
      <TextInput style={s.input} value={form.fullName} onChangeText={(text) => setForm({ ...form, fullName: text })} />
      <Text style={s.error}>{errors.fullName}</Text>

      <Text>Email</Text>
      <TextInput style={s.input} value={form.email} onChangeText={(text) => setForm({ ...form, email: text })} keyboardType="email-address" autoCapitalize="none" />
      <Text style={s.error}>{errors.email}</Text>

      <Text>Password</Text>
      <TextInput style={s.input} value={form.password} onChangeText={(text) => setForm({ ...form, password: text })} secureTextEntry />
      <Text style={s.error}>{errors.password}</Text>

      <Text>Confirm Password</Text>
      <TextInput style={s.input} value={form.confirm} onChangeText={(text) => setForm({ ...form, confirm: text })} secureTextEntry />
      <Text style={s.error}>{errors.confirm}</Text>

      <Text>Phone Number</Text>
      <TextInput style={s.input} value={form.phone} onChangeText={(text) => setForm({ ...form, phone: text })} keyboardType="phone-pad" />
      <Text style={s.error}>{errors.phone}</Text>

      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Switch value={form.terms} onValueChange={(value) => setForm({ ...form, terms: value })} />
        <Text style={{ marginLeft: 8 }}>I accept the terms and conditions</Text>
      </View>
      <Text style={s.error}>{errors.terms}</Text>

      <Button title="Submit" onPress={handleSubmit} />
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const s = {
  input: { borderWidth: 1, borderColor: 'gray', padding: 8, marginTop: 4, borderRadius: 4 },
  error: { color: 'red', marginBottom: 8 },
};
