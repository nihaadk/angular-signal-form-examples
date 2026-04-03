/**
 * Data model for the User Registration form (Example 1).
 */
export interface Registration {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export const emptyRegistration: Registration = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
};
