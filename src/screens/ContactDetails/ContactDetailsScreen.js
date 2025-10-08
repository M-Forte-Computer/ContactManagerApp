import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useContacts } from '../../utils/ContactContext';
import { GlobalStyles } from '../../styles/globalStyles';

const ContactDetailsScreen = ({ route }) => {
  const { contactId } = route.params;
  const { contacts } = useContacts();
  const contact = contacts.find(c => c.id === contactId);

  if (!contact) {
    return (
      <View style={GlobalStyles.container}>
        <Text style={styles.notFound}>Contact not found.</Text>
      </View>
    );
  }

  return (
    <View style={GlobalStyles.container}>
      <Text style={styles.name}>{contact.firstName} {contact.lastName}</Text>
      <Text style={styles.info}>Email: {contact.email}</Text>
      <Text style={styles.info}>Phone: {contact.phone}</Text>
      <Text style={styles.info}>Company: {contact.company}</Text>
      <Text style={styles.info}>Notes: {contact.notes}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  notFound: {
    fontSize: 18,
    color: 'red',
    textAlign: 'center',
    marginTop: 40,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  info: {
    fontSize: 16,
    marginBottom: 8,
  },
});

export default ContactDetailsScreen;
