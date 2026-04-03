import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import {
  email,
  form,
  FormField,
  FormRoot,
  minLength,
  required,
} from '@angular/forms/signals';
import { PageWithTitleComponent } from '../../components/page-with-title/page-with-title';
import { FieldErrorsComponent } from '../../components/field-errors/field-errors';
import { Registration, emptyRegistration } from '../../models/registration';

/**
 * Example 1 – User Registration Form
 *
 * Demonstrates the fundamental building blocks of Signal Forms:
 *
 *  • `signal<T>()` – writable signal that holds the form data
 *  • `form(signal, schema)` – creates a FieldTree from the signal and attaches
 *    validation rules defined in the schema callback
 *  • `FormField` directive – binds an <input> to a field in the FieldTree;
 *    reads the current value and writes back user input automatically
 *  • `FormRoot` directive – connects the <form> element to the submission action;
 *    prevents the default POST, disables browser validation, and blocks submit
 *    when any validator is failing
 *
 * Validators used: `required`, `minLength`, `email`
 *
 */
@Component({
  selector: 'app-example1-registration',
  imports: [PageWithTitleComponent, FieldErrorsComponent, FormField, FormRoot, JsonPipe],
  templateUrl: './example1-registration.html',
})
export class Example1RegistrationPage {
  /**
   * Writable signal that acts as the single source of truth for the form.
   * The FormField directive keeps this in sync with the user's input.
   */
  protected readonly user = signal<Registration>({ ...emptyRegistration });

  /**
   * Signal Form created from `user`.
   *
   * The `path` argument is a type-safe proxy (SchemaPathTree) – referencing
   * `path.email` is equivalent to pointing at the `email` property but without
   * using fragile string keys.
   */
  protected readonly registrationForm = form(
    this.user,
    (path) => {
      // First name: mandatory, at least 2 characters
      required(path.firstName, { message: 'First name is required.' });
      minLength(path.firstName, 2, { message: 'First name must be at least 2 characters.' });

      // Last name: mandatory, at least 2 characters
      required(path.lastName, { message: 'Last name is required.' });
      minLength(path.lastName, 2, { message: 'Last name must be at least 2 characters.' });

      // Email: mandatory and must be a valid e-mail address
      required(path.email, { message: 'Email is required.' });
      email(path.email, { message: 'Please enter a valid email address.' });

      // Password: mandatory, minimum 8 characters for basic security
      required(path.password, { message: 'Password is required.' });
      minLength(path.password, 8, { message: 'Password must be at least 8 characters.' });
    },
    {
      submission: {
        /**
         * Called by FormRoot when the form is submitted and all validators pass.
         * The `fieldTree` parameter is the full FieldTree<Registration>; access
         * the current value with `fieldTree().value()`.
         * Return `null` on success, or a ValidationError to surface backend errors.
         */
        action: async (fieldTree) => {
          this.submitted = true;
          console.log('Registered user:', fieldTree().value());
          return null;
        },
        /**
         * 'none' – submission is blocked when any validator is failing or pending.
         * 'pending' – pending (async) validators are ignored.
         * 'all'     – all validators are ignored.
         */
        ignoreValidators: 'none',
        /**
         * Called when the user tries to submit but the form is invalid.
         * Use this to focus the first invalid field or show a notification.
         */
        onInvalid: () => {
          this.validationFailed = true;
        },
      },
    },
  );

  protected submitted = false;
  protected validationFailed = false;

  protected reset(): void {
    this.user.set({ ...emptyRegistration });
    this.submitted = false;
    this.validationFailed = false;
  }
}
