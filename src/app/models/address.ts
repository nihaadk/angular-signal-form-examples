/**
 * Nested address model used by Example 4 (Nested Forms).
 */
export interface Address {
  street: string;
  city: string;
  zip: string;
  country: string;
}

export const emptyAddress: Address = {
  street: '',
  city: '',
  zip: '',
  country: '',
};
