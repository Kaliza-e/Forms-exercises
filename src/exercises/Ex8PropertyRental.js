import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView } from 'react-native';

const MONTHLY_RENT = 300; // Challenge: income must be at least 3 times the rent

export default function Ex8PropertyRental() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [income, setIncome] = useState('');
  const [location, setLocation] = useState('');
  const [moveIn, setMoveIn] = useState('');
  const [employment, setEmployment] = useState('');
  const [info, setInfo] = useState('');
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    const e = {};

    if (name.trim() === '') e.name = 'Applicant name is required';
    if (phone.trim() === '') e.phone = 'Phone is required';
    if (!/^\S+@\S+\.\S+$/.test(email)) e.email = 'Enter a valid email';
    if (propertyType.trim() === '') e.propertyType = 'Property type is required';

    if (!Number.isInteger(Number(bedrooms)) || Number(bedrooms) <= 0)
      e.bedrooms = 'Bedrooms must be an integer greater than 0';

    if (isNaN(Number(income)) || Number(income) <= 0)
      e.income = 'Monthly income must be a number greater than 0';
    else if (Number(income) < 3 * MONTHLY_RENT)
      e.income = 'Monthly income must be at least 3 times the monthly rent';

    if (location.trim() === '') e.location = 'Preferred location is required';

    if (!/^\d{4}-\d{2}-\d{2}$/.test(moveIn) || isNaN(new Date(moveIn)))
      e.moveIn = 'Enter a valid move-in date (YYYY-MM-DD)';
    else if (new Date(moveIn) < new Date(new Date().toDateString()))
      e.moveIn = 'Move-in date cannot be in the past';

    if (employment.trim() === '') e.employment = 'Employment status is required';
    if (info.length > 250) e.info = 'Maximum 250 characters';

    setErrors(e);
    if (Object.keys(e).length === 0) setMessage('Application submitted successfully!');
    else setMessage('');
  };

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Property Rental Application</Text>
      {message !== '' && <Text style={{ color: 'green', marginVertical: 10 }}>{message}</Text>}

      <Text>Applicant Name</Text>
      <TextInput style={s.input} value={name} onChangeText={setName} />
      <Text style={s.error}>{errors.name}</Text>

      <Text>Phone</Text>
      <TextInput style={s.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <Text style={s.error}>{errors.phone}</Text>

      <Text>Email</Text>
      <TextInput style={s.input} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <Text style={s.error}>{errors.email}</Text>

      <Text>Property Type</Text>
      <TextInput style={s.input} value={propertyType} onChangeText={setPropertyType} />
      <Text style={s.error}>{errors.propertyType}</Text>

      <Text>Number of Bedrooms</Text>
      <TextInput style={s.input} value={bedrooms} onChangeText={setBedrooms} keyboardType="numeric" />
      <Text style={s.error}>{errors.bedrooms}</Text>

      <Text>Monthly Income</Text>
      <TextInput style={s.input} value={income} onChangeText={setIncome} keyboardType="numeric" />
      <Text style={s.error}>{errors.income}</Text>

      <Text>Preferred Location</Text>
      <TextInput style={s.input} value={location} onChangeText={setLocation} />
      <Text style={s.error}>{errors.location}</Text>

      <Text>Move-in Date (YYYY-MM-DD)</Text>
      <TextInput style={s.input} value={moveIn} onChangeText={setMoveIn} />
      <Text style={s.error}>{errors.moveIn}</Text>

      <Text>Employment Status</Text>
      <TextInput style={s.input} value={employment} onChangeText={setEmployment} />
      <Text style={s.error}>{errors.employment}</Text>

      <Text>Additional Information (optional)</Text>
      <TextInput style={s.input} value={info} onChangeText={setInfo} multiline />
      <Text style={s.error}>{errors.info}</Text>

      <Button title="Submit" onPress={handleSubmit} />
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const s = {
  input: { borderWidth: 1, borderColor: 'gray', padding: 8, marginTop: 4, borderRadius: 4 },
  error: { color: 'red', marginBottom: 8 },
};
