import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView } from 'react-native';

// Returns an object with one error message for every invalid field
const validate = (f) => {
  const e = {};
  if (f.name.trim() === '') e.name = 'Customer name is required';
  if (f.phone.trim() === '') e.phone = 'Phone number is required';
  else if (!/^\+?[0-9]{9,15}$/.test(f.phone.replace(/[\s-]/g, ''))) e.phone = 'Phone number is invalid';
  if (f.email.trim() === '') e.email = 'Email is required';
  else if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Email address is invalid';
  if (f.address.trim() === '') e.address = 'Delivery address is required';
  if (f.city.trim() === '') e.city = 'City is required';
  if (!Number.isInteger(Number(f.qty)) || Number(f.qty) <= 0) e.qty = 'Quantity must be greater than 0';
  if (f.payment.trim() === '') e.payment = 'Payment method is required';
  if (f.delivery.trim() === '') e.delivery = 'Delivery option is required';
  return e;
};

export default function Ex6Checkout() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', city: '', qty: '', payment: '', delivery: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    const e = validate(form);
    setErrors(e);
    // Submit only when there are no errors
    if (Object.keys(e).length === 0) setMessage('Order placed successfully!');
    else setMessage('');
  };

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Checkout</Text>
      {message !== '' && <Text style={{ color: 'green', marginVertical: 10 }}>{message}</Text>}

      <Text>Customer Name</Text>
      <TextInput style={s.input} value={form.name} onChangeText={(text) => setForm({ ...form, name: text })} />
      <Text style={s.error}>{errors.name}</Text>

      <Text>Phone Number</Text>
      <TextInput style={s.input} value={form.phone} onChangeText={(text) => setForm({ ...form, phone: text })} keyboardType="phone-pad" />
      <Text style={s.error}>{errors.phone}</Text>

      <Text>Email</Text>
      <TextInput style={s.input} value={form.email} onChangeText={(text) => setForm({ ...form, email: text })} keyboardType="email-address" autoCapitalize="none" />
      <Text style={s.error}>{errors.email}</Text>

      <Text>Delivery Address</Text>
      <TextInput style={s.input} value={form.address} onChangeText={(text) => setForm({ ...form, address: text })} />
      <Text style={s.error}>{errors.address}</Text>

      <Text>City</Text>
      <TextInput style={s.input} value={form.city} onChangeText={(text) => setForm({ ...form, city: text })} />
      <Text style={s.error}>{errors.city}</Text>

      <Text>Product Quantity</Text>
      <TextInput style={s.input} value={form.qty} onChangeText={(text) => setForm({ ...form, qty: text })} keyboardType="numeric" />
      <Text style={s.error}>{errors.qty}</Text>

      <Text>Payment Method</Text>
      <TextInput style={s.input} value={form.payment} onChangeText={(text) => setForm({ ...form, payment: text })} />
      <Text style={s.error}>{errors.payment}</Text>

      <Text>Delivery Option</Text>
      <TextInput style={s.input} value={form.delivery} onChangeText={(text) => setForm({ ...form, delivery: text })} />
      <Text style={s.error}>{errors.delivery}</Text>

      <Button title="Submit" onPress={handleSubmit} />
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const s = {
  input: { borderWidth: 1, borderColor: 'gray', padding: 8, marginTop: 4, borderRadius: 4 },
  error: { color: 'red', marginBottom: 8 },
};
