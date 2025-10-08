import React, {useState, useRef, useCallback} from 'react';
import {
  View,
  ScrollView,
  Alert,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {useContacts} from '../../utils/ContactContext';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import {validateContact} from '../../data/contactsData';
import {Colors, Spacing, GlobalStyles} from '../../styles/globalStyles';

// ✅ Helper: Automatically formats phone numbers to (XXX) XXX-XXXX or +1 (XXX) XXX-XXXX
const formatPhoneNumber = (value) => {
  const cleaned = value.replace(/\D/g, ''); // remove all non-digits
  if (cleaned.length === 0) return '';

  // If starts with 1 and has 11 digits → treat as country code
  if (cleaned.length <= 10) {
    const match = cleaned.match(/^(\d{0,3})(\d{0,3})(\d{0,4})$/);
    if (match) {
      let formatted = '';
      if (match[1]) formatted = `(${match[1]}`;
      if (match[1]?.length === 3) formatted += ') ';
      if (match[2]) formatted += match[2];
      if (match[2]?.length === 3) formatted += '-';
      if (match[3]) formatted += match[3];
      return formatted;
    }
  } else {
    const match = cleaned.match(/^1?(\d{3})(\d{3})(\d{4})$/);
    if (match) {
      return `+1 (${match[1]}) ${match[2]}-${match[3]}`;
    }
  }
  return value;
};

const AddContactScreen = ({navigation, route}) => {
  const {addContact, updateContact} = useContacts();
  const isEdit = route?.params?.contact;
  const existingContact = route?.params?.contact;

  const [formData, setFormData] = useState({
    firstName: existingContact?.firstName || '',
    lastName: existingContact?.lastName || '',
    email: existingContact?.email || '',
    phone: existingContact?.phone || '',
    company: existingContact?.company || '',
    notes: existingContact?.notes || '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Form refs
  const lastNameRef = useRef();
  const emailRef = useRef();
  const phoneRef = useRef();
  const companyRef = useRef();
  const notesRef = useRef();

  // Handle field change
  const handleFieldChange = useCallback(
    (field, value) => {
      setFormData((prev) => ({...prev, [field]: value}));
      if (errors[field]) {
        setErrors((prev) => ({...prev, [field]: null}));
      }
    },
    [errors],
  );

  // ✅ Validate & Submit
  const handleSubmit = useCallback(async () => {
    const {isValid, errors: validationErrors} = validateContact(formData);
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    try {
      if (isEdit) {
        await updateContact(existingContact.id, formData);
        Alert.alert('Success', 'Contact updated successfully');
      } else {
        await addContact(formData);
        Alert.alert('Success', 'Contact added successfully');
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save contact. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [formData, isEdit, existingContact, addContact, updateContact, navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.formContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          
          <CustomInput
            label="First Name"
            value={formData.firstName}
            onChangeText={(value) => handleFieldChange('firstName', value)}
            error={errors.firstName}
            leftIcon="person"
            returnKeyType="next"
            onSubmitEditing={() => lastNameRef.current?.focus()}
            blurOnSubmit={false}
          />

          <CustomInput
            ref={lastNameRef}
            label="Last Name"
            value={formData.lastName}
            onChangeText={(value) => handleFieldChange('lastName', value)}
            error={errors.lastName}
            leftIcon="person-outline"
            returnKeyType="next"
            onSubmitEditing={() => emailRef.current?.focus()}
            blurOnSubmit={false}
          />

          <CustomInput
            ref={emailRef}
            label="Email"
            value={formData.email}
            onChangeText={(value) => handleFieldChange('email', value)}
            error={errors.email}
            leftIcon="email"
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
            onSubmitEditing={() => phoneRef.current?.focus()}
            blurOnSubmit={false}
          />

        
          <CustomInput
            ref={phoneRef}
            label="Phone"
            value={formData.phone}
            onChangeText={(value) => {
              const formatted = formatPhoneNumber(value);
              handleFieldChange('phone', formatted);
            }}
            error={errors.phone}
            leftIcon="phone"
            keyboardType="phone-pad"
            returnKeyType="next"
            onSubmitEditing={() => companyRef.current?.focus()}
            blurOnSubmit={false}
          />

          <CustomInput
            ref={companyRef}
            label="Company"
            value={formData.company}
            onChangeText={(value) => handleFieldChange('company', value)}
            leftIcon="business"
            returnKeyType="next"
            onSubmitEditing={() => notesRef.current?.focus()}
            blurOnSubmit={false}
          />

          <CustomInput
            ref={notesRef}
            label="Notes"
            value={formData.notes}
            onChangeText={(value) => handleFieldChange('notes', value)}
            leftIcon="notes"
            multiline={true}
            numberOfLines={4}
            returnKeyType="done"
          />
        </ScrollView>

        <View style={styles.buttonContainer}>
          <CustomButton
            title={isEdit ? 'Update Contact' : 'Add Contact'}
            onPress={handleSubmit}
            loading={loading}
            disabled={loading}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    ...GlobalStyles.container,
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
  },
  formContainer: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  buttonContainer: {
    padding: Spacing.md,
    paddingTop: Spacing.sm,
    backgroundColor: Colors.surface,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: -2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});

export default AddContactScreen;
