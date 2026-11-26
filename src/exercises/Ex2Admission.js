import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView } from 'react-native';

// true when the text is a real date written as YYYY-MM-DD
const validDate = (text) => /^\d{4}-\d{2}-\d{2}$/.test(text) && !isNaN(new Date(text));

// Returns an object with one error message for every invalid field
const validate = (f) => {
  const e = {};
  if (f.name.trim() === '') e.name = 'Student name is required';
  if (f.dob.trim() === '') e.dob = 'Date of birth is required';
  else if (!validDate(f.dob)) e.dob = 'Enter a valid date (YYYY-MM-DD)';
  else if (new Date(f.dob) > new Date()) e.dob = 'Date of birth cannot be in the future';
  if (f.gender.trim() === '') e.gender = 'Gender is required';
  if (f.nationality.trim() === '') e.nationality = 'Nationality is required';
  if (f.email.trim() === '') e.email = 'Email is required';
  else if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Email address is invalid';
  if (f.phone.trim() === '') e.phone = 'Phone is required';
  else if (!/^\+?[0-9]{9,15}$/.test(f.phone.replace(/[\s-]/g, ''))) e.phone = 'Phone number is invalid';
  if (f.school.trim() === '') e.school = 'Previous school is required';
  if (f.program.trim() === '') e.program = 'Program is required';
  if (f.score.trim() === '' || isNaN(Number(f.score))) e.score = 'Academic score must be a number';
  else if (Number(f.score) < 0 || Number(f.score) > 100) e.score = 'Academic score must be between 0 and 100';
  else if (Number(f.score) < 50) e.score = 'Academic Score must be at least 50 for the application to proceed';
  return e;
};

export default function Ex2Admission() {
  const [form, setForm] = useState({ name: '', dob: '', gender: '', nationality: '', email: '', phone: '', school: '', program: '', score: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    const e = validate(form);
    setErrors(e);
    // Submit only when there are no errors
    if (Object.keys(e).length === 0) setMessage('Application submitted successfully!');
    else setMessage('');
  };

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Student Admission</Text>
      {message !== '' && <Text style={{ color: 'green', marginVertical: 10 }}>{message}</Text>}

      <Text>Student Name</Text>
      <TextInput style={s.input} value={form.name} onChangeText={(text) => setForm({ ...form, name: text })} />
      <Text style={s.error}>{errors.name}</Text>

      <Text>Date of Birth (YYYY-MM-DD)</Text>
      <TextInput style={s.input} value={form.dob} onChangeText={(text) => setForm({ ...form, dob: text })} />
      <Text style={s.error}>{errors.dob}</Text>

      <Text>Gender</Text>
      <TextInput style={s.input} value={form.gender} onChangeText={(text) => setForm({ ...form, gender: text })} />
      <Text style={s.error}>{errors.gender}</Text>

      <Text>Nationality</Text>
      <TextInput style={s.input} value={form.nationality} onChangeText={(text) => setForm({ ...form, nationality: text })} />
      <Text style={s.error}>{errors.nationality}</Text>

      <Text>Email</Text>
      <TextInput style={s.input} value={form.email} onChangeText={(text) => setForm({ ...form, email: text })} keyboardType="email-address" autoCapitalize="none" />
      <Text style={s.error}>{errors.email}</Text>

      <Text>Phone</Text>
      <TextInput style={s.input} value={form.phone} onChangeText={(text) => setForm({ ...form, phone: text })} keyboardType="phone-pad" />
      <Text style={s.error}>{errors.phone}</Text>

      <Text>Previous School</Text>
      <TextInput style={s.input} value={form.school} onChangeText={(text) => setForm({ ...form, school: text })} />
      <Text style={s.error}>{errors.school}</Text>

      <Text>Program</Text>
      <TextInput style={s.input} value={form.program} onChangeText={(text) => setForm({ ...form, program: text })} />
      <Text style={s.error}>{errors.program}</Text>

      <Text>Academic Score (0-100)</Text>
      <TextInput style={s.input} value={form.score} onChangeText={(text) => setForm({ ...form, score: text })} keyboardType="numeric" />
      <Text style={s.error}>{errors.score}</Text>

      <Button title="Submit" onPress={handleSubmit} />
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const s = {
  input: { borderWidth: 1, borderColor: 'gray', padding: 8, marginTop: 4, borderRadius: 4 },
  error: { color: 'red', marginBottom: 8 },
};
