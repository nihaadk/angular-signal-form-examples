import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import {
  apply,
  email,
  form,
  FormField,
  FormRoot,
  minLength,
  pattern,
  required,
  schema,
} from '@angular/forms/signals';
import { PageWithTitleComponent } from '../../components/page-with-title/page-with-title';
import { FieldErrorsComponent } from '../../components/field-errors/field-errors';
import { Address } from '../../models/address';
import { Person, emptyPerson } from '../../models/person';

// ---------------------------------------------------------------------------
// Schemas – defined separately so they can be reused across the app.
// ---------------------------------------------------------------------------

/**
 * Standalone schema for an Address object.
 * Because it targets `Address` it has no knowledge of the parent model,
 * making it reusable wherever an address needs to be validated.
 */
const addressSchema = schema<Address>((path) => {
  required(path.street, { message: 'Street is required.' });
  required(path.city, { message: 'City is required.' });

  // ZIP code: digits only, 4–10 characters
  required(path.zip, { message: 'ZIP code is required.' });
  pattern(path.zip, /^\d{4,10}$/, { message: 'ZIP must contain 4–10 digits.' });

  required(path.country, { message: 'Country is required.' });
  minLength(path.country, 2, { message: 'Country must be at least 2 characters.' });
});

/**
 * Example 4 – Person Form with Nested Address (Nested Forms)
 *
 * Demonstrates how Signal Forms handle deeply nested objects:
 *
 *  • `schema<T>()` – define a reusable schema for a sub-type (here: Address)
 *  • `apply(path.address, addressSchema)` – include all rules from addressSchema
 *    at the `address` node of the parent FieldTree; schemas can reference each
 *    other to build composable validation hierarchies
 *  • Deep FieldTree access: `personForm.address.street()` navigates into the
 *    nested FieldTree exactly like accessing a nested object property
 *  • `@let` alias: avoids repeating long chains like
 *    `personForm.address.street().errors()` in the template
 *
 */
@Component({
  selector: 'app-example4-nested-forms',
  imports: [PageWithTitleComponent, FieldErrorsComponent, FormField, FormRoot, JsonPipe],
  templateUrl: './example4-nested-forms.html',
})
export class Example4NestedFormsPage {
  protected readonly person = signal<Person>({ ...emptyPerson, address: { ...emptyPerson.address } });

  protected readonly personForm = form(
    this.person,
    (path) => {
      required(path.firstName, { message: 'First name is required.' });
      required(path.lastName, { message: 'Last name is required.' });
      required(path.email, { message: 'Email is required.' });
      email(path.email, { message: 'Please enter a valid email address.' });

      /**
       * Include all addressSchema rules at the `address` level.
       * `apply` merges the rules into the parent schema without creating a
       * separate form – the result is one unified FieldTree.
       */
      apply(path.address, addressSchema);
    },
    {
      submission: {
        action: async (fieldTree) => {
          this.submitted = true;
          console.log('Person saved:', fieldTree().value());
          return null;
        },
        ignoreValidators: 'none',
        onInvalid: () => {
          this.validationFailed = true;
        },
      },
    },
  );

  protected submitted = false;
  protected validationFailed = false;

  protected reset(): void {
    this.person.set({ ...emptyPerson, address: { ...emptyPerson.address } });
    this.submitted = false;
    this.validationFailed = false;
  }
}
