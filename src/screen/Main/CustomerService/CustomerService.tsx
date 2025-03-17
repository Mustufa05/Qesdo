import {StyleSheet, Text, View, TextInput, ScrollView} from 'react-native';
import React from 'react';
import Header from '../../../components/Header';
import {moderateScale} from 'react-native-size-matters';
import {Fonts} from '../../../constants/Fonts';
import Button from '../../../components/Button/Button';

const CustomerService = () => {
  return (
    <View style={styles.container}>
      <Header title="Customer Service" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.form}>
          <Text style={styles.label}>Your Name</Text>
          <TextInput
            style={styles.input}
            placeholderTextColor={'#475569'}
            placeholder="Enter your name"
          />

          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            keyboardType="email-address"
            placeholderTextColor={'#475569'}
          />

          <Text style={styles.label}>Phone Number</Text>
          <View style={styles.phoneContainer}>
            <Text style={styles.countryCode}>+31</Text>
            <TextInput
              style={styles.phoneInput}
              placeholder="Enter mobile number"
              keyboardType="phone-pad"
              placeholderTextColor={'#475569'}
            />
          </View>

          <Text style={styles.label}>Subject</Text>
          <TextInput
            style={styles.input}
            placeholder="Subject"
            placeholderTextColor={'#475569'}
          />

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="write here"
            multiline={true}
            numberOfLines={4}
            placeholderTextColor={'#475569'}
          />
        </View>
      </ScrollView>
      <Button title="Send" style={styles.btnContainer} onPress={() => {}} />
    </View>
  );
};

export default CustomerService;

const styles = StyleSheet.create({
  btnContainer: {
    width: '94%',
    alignSelf: 'center',
    borderRadius: moderateScale(6),
    padding: moderateScale(10),
    marginTop: moderateScale(15),
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  form: {
    marginTop: 20,
    marginHorizontal: moderateScale(16),
  },
  label: {
    fontSize: 15,
    marginBottom: 5,
    fontFamily: Fonts.Bold,
    color: '#18251F',
  },
  input: {
    height: 45,
    borderWidth: 1,
    borderColor: '#E3E3E3',
    borderRadius: 15,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    marginBottom: 15,
    color: 'black',
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E3E3E3',
    borderRadius: 8,
    backgroundColor: '#fff',
    marginBottom: 15,
  },
  countryCode: {
    paddingHorizontal: 10,
    fontSize: 16,
    fontWeight: '600',
  },
  phoneInput: {
    flex: 1,
    height: 45,
    paddingHorizontal: 10,
  },
  textArea: {
    height: moderateScale(169),
    textAlignVertical: 'top',
  },
});
