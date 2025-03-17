import {Email, stringValidation, yupObj} from './validation.schema';

export const ServiceSchmea = yupObj.shape({
  description: stringValidation('Session Description', 10, 100),
  name: stringValidation('Session Name', 3, 30),
  price: stringValidation('Session Price', 1),
  timeSlotDuration: stringValidation('Field', 1),
});
