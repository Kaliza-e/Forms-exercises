import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView } from 'react-native';

// Returns an object with one error message for every invalid field
const validate = (f) => {
  const e = {};
  if (f.accName.trim() === '') e.accName = 'Account name is required';
  if (f.accNo === '') e.accNo = 'Account number is required';
  else if (!/^[0-9]+$/.test(f.accNo)) e.accNo = 'Account number must contain numbers only';
  if (f.amount === '' || isNaN(Number(f.amount)) || Number(f.amount) <= 0) e.amount = 'Amount must be greater than 0';
  if (f.currency.trim() === '') e.currency = 'Currency is required';
  if (f.desc.length > 100) e.desc = 'Description must not exceed 100 characters';
  if (!/^[0-9]{4}$/.test(f.pin)) e.pin = 'PIN must be exactly 4 digits';
  return e;
};

export default function Ex3Transfer() {
  const [form, setForm] = useState({ accName: '', accNo: '', amount: '', currency: '', desc: '', pin: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    const e = validate(form);
    setErrors(e);
    // Submit only when there are no errors
    if (Object.keys(e).length === 0) setMessage('Transfer completed successfully!');
    else setMessage('');
  };

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Money Transfer</Text>
      {message !== '' && <Text style={{ color: 'green', marginVertical: 10 }}>{message}</Text>}

      <Text>Account Name</Text>
      <TextInput style={s.input} value={form.accName} onChangeText={(text) => setForm({ ...form, accName: text })} />
      <Text style={s.error}>{errors.accName}</Text>

      <Text>Account Number</Text>
      <TextInput style={s.input} value={form.accNo} onChangeText={(text) => setForm({ ...form, accNo: text })} keyboardType="numeric" />
      <Text style={s.error}>{errors.accNo}</Text>

      <Text>Amount</Text>
      <TextInput style={s.input} value={form.amount} onChangeText={(text) => setForm({ ...form, amount: text })} keyboardType="numeric" />
      <Text style={s.error}>{errors.amount}</Text>

      <Text>Currency</Text>
      <TextInput style={s.input} value={form.currency} onChangeText={(text) => setForm({ ...form, currency: text })} />
      <Text style={s.error}>{errors.currency}</Text>

      <Text>Transfer Description (optional)</Text>
      <TextInput style={s.input} value={form.desc} onChangeText={(text) => setForm({ ...form, desc: text })} multiline />
      <Text style={s.error}>{errors.desc}</Text>

      <Text>PIN</Text>
      <TextInput style={s.input} value={form.pin} onChangeText={(text) => setForm({ ...form, pin: text })} keyboardType="numeric" secureTextEntry maxLength={4} />
      <Text style={s.error}>{errors.pin}</Text>

      {/* The button stays disabled until every field is valid */}
      <Button title="Submit" onPress={handleSubmit} disabled={Object.keys(validate(form)).length > 0} />
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const s = {
  input: { borderWidth: 1, borderColor: 'gray', padding: 8, marginTop: 4, borderRadius: 4 },
  error: { color: 'red', marginBottom: 8 },
};
