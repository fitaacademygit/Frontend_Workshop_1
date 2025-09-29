import * as yup from 'yup';

// Validation schema using Yup
export const validationSchema = yup.object({
  fullname: yup
    .string()
    .required('Full name is required')
    .min(2, 'Full name must be at least 2 characters long'),
  
  email: yup
    .string()
    .required('Email address is required')
    .email('Please enter a valid email address'),
  
  password: yup
    .string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters long'),
  
  age: yup
    .number()
    .required('Age is required')
    .positive('Age must be a positive number')
    .integer('Age must be a whole number')
    .min(1, 'Age must be at least 1')
    .max(120, 'Age cannot be more than 120'),
  
  birthdate: yup
    .date()
    .required('Date of birth is required')
    .max(new Date(), 'Date of birth must be in the past'),
  
  phone: yup
    .string()
    .required('Phone number is required')
    .matches(/^[\+]?[0-9\s\-\(\)]{10,}$/, 'Please enter a valid phone number'),
  
  website: yup
    .string()
    .url('Please enter a valid URL (starting with http:// or https://)')
    .nullable()
    .transform((value, originalValue) => {
      return originalValue === '' ? null : value;
    }),
  
  country: yup
    .string()
    .required('Please select a country'),
  
  gender: yup
    .string()
    .required('Please select a gender'),
  
  hobbies: yup
    .array()
    .min(1, 'Please select at least one hobby')
    .required('Please select at least one hobby'),
  
  bio: yup
    .string()
    .required('Bio is required')
    .min(10, 'Bio must be at least 10 characters long')
    .max(500, 'Bio must be less than 500 characters long')
});