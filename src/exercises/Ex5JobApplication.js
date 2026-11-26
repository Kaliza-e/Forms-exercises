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
  if (f.position.trim() === '') e.position = 'Position is required';
  if (f.education.trim() === '') e.education = 'Education level is required';
  if (f.years.trim() === '' || isNaN(Number(f.years)) || Number(f.years) < 0) e.years = 'Years of experience must be a number (0 or more)';
  if (f.cover.trim() === '') e.cover = 'Cover letter is required';
  else if (f.cover.trim().length < 50) e.cover = 'Cover letter must contain at least 50 characters';
  if (f.cv.trim() === '') e.cv = 'CV is required';
  return e;
};

export default function Ex5JobApplication() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', position: '', education: '', years: '', cover: '', cv: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    const e = validate(form);
    setErrors(e);
    // Submit only when there are no errors
    if (Object.keys(e).length === 0) setMessage('Application submitted successfully');
    else setMessage('');
  };

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Job Application</Text>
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

      <Text>Position</Text>
      <TextInput style={s.input} value={form.position} onChangeText={(text) => setForm({ ...form, position: text })} />
      <Text style={s.error}>{errors.position}</Text>

      <Text>Education Level</Text>
      <TextInput style={s.input} value={form.education} onChangeText={(text) => setForm({ ...form, education: text })} />
      <Text style={s.error}>{errors.education}</Text>

      <Text>Years of Experience</Text>
      <TextInput style={s.input} value={form.years} onChangeText={(text) => setForm({ ...form, years: text })} keyboardType="numeric" />
      <Text style={s.error}>{errors.years}</Text>

      <Text>Cover Letter (min 50 characters)</Text>
      <TextInput style={s.input} value={form.cover} onChangeText={(text) => setForm({ ...form, cover: text })} multiline />
      <Text style={s.error}>{errors.cover}</Text>

      <Text>CV (file name, e.g. cv.pdf)</Text>
      <TextInput style={s.input} value={form.cv} onChangeText={(text) => setForm({ ...form, cv: text })} />
      <Text style={s.error}>{errors.cv}</Text>

      <Button title="Submit" onPress={handleSubmit} />
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const s = {
  input: { borderWidth: 1, borderColor: 'gray', padding: 8, marginTop: 4, borderRadius: 4 },
  error: { color: 'red', marginBottom: 8 },
};
