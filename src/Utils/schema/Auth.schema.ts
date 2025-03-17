import {Email, stringValidation, yupObj} from './validation.schema';
import * as yup from 'yup';

export const loginSchema = yupObj.shape({
  email: yup.string().email('Invalid email').required('Email is required'),

  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

export const registerSchema = () =>
  yupObj.shape({
    email: yup.string().email('Invalid email').required('Email is required'),

    password: yup
      .string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),

    ConfirmPassword: yup
      .string()
      .oneOf([yup.ref('password')], 'Passwords do not match')
      .required('Confirm Password is required'),
  });

export const registerSchemaProvider = () =>
  yupObj.shape({
    howLongHaveYouBeenPracticing: stringValidation('Field'),
    howMuchDidYourCertificationCost: stringValidation('Field'),
    instructorWebsite: stringValidation('Field'),
  });

export const SocialRegisterProviderSchema = () =>
  yupObj.shape({
    howLongHaveYouBeenPracticing: stringValidation('Field'),
    howMuchDidYourCertificationCost: stringValidation('Field'),
    instructorWebsite: stringValidation('Field'),
    firstName: stringValidation('First Name'),
    lastName: stringValidation('Last Name'),
    userName: stringValidation('User Name'),
    countryCode: stringValidation('Country Code'),
    mobileNumber: stringValidation('Phone Number', 2),
  });

export const ProviderCompleteProfileSchema = () =>
  yupObj.shape({
    tagLine: stringValidation('Tag Line'),
    aboutMe: stringValidation('About Me'),
  });
export const editProfileSchema = yupObj.shape({
  firstName: stringValidation('First Name'),
  lastName: stringValidation('Last Name'),
  userName: stringValidation('User Name'),
  countryCode: stringValidation('Country Code'),
  mobileNumber: stringValidation('Phone Number', 2),
  email: Email,
});

export const ComplateProfile = yupObj.shape({
  firstName: yup
    .string()
    .min(2, 'Must be at least 2 characters')
    .max(50, 'Must not exceed 50 characters')
    .required('First name is required'),

  dateOfBirth: yup
    .string()
    .required('Date of birth is required')
    .test('valid-date', 'Please enter a valid date of birth', value => {
      return /^\d{2}\/\d{2}\/\d{4}$/.test(value);
    }),

  gender: yup
    .string()
    .oneOf(['Male', 'Female', 'Other'], 'Please select a valid gender')
    .required('Gender is required'),
});
