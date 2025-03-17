import {object, string} from 'yup';
import * as Yup from 'yup';

export const stringValidation = (name: string, min = 1, max = 255) => {
  return string()
    .required(`${name as any} ${'is required'}`)
    .min(
      min,
      `${name as any} ${'must be at least'} ${min} ${'characters long'}`,
    )
    .max(max, `${name as any} ${'must be at most'} ${max} "characters long"`)
    .trim();
};

export const customStringValidation = (message: string) => {
  return string().required(message).trim();
};

export const addStrValidation = () => {
  return customStringValidation('Invalid Address Choose Different Address');
};

export const yupObj = object();

export let emailReg =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

export const Email = string()
  .matches(emailReg, {message: 'Invalid Email'})
  .required('Email is required');

export const numberValidation = (name: string, min?: number, max?: number) => {
  let validation = Yup.number()
    .required(`Required`)
    .typeError(`Invalid`)
    .positive(`Invalid`)
    .nullable(`Invalid`); // Allow null values if necessary

  if (min !== undefined) {
    validation = validation.min(min, `Invalid`);
  }

  if (max !== undefined) {
    validation = validation.max(max, `Invalid`);
  }

  return validation;
};
