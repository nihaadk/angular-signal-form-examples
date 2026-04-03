import { Address, emptyAddress } from './address';

/**
 * Person model with a nested Address – used by Example 4 (Nested Forms).
 */
export interface Person {
  firstName: string;
  lastName: string;
  email: string;
  address: Address;
}

export const emptyPerson: Person = {
  firstName: '',
  lastName: '',
  email: '',
  address: { ...emptyAddress },
};
