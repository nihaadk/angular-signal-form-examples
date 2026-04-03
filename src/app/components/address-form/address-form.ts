import { Component, input } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';
import { FieldErrorsComponent } from '../field-errors/field-errors';
import { Address } from '../../models/address';

/**
 * Reusable address sub-form component.
 *
 * Accepts a `FieldTree<Address>` from a parent Signal Form and renders
 * all address fields with validation. Because `FieldTree<Address>` is both
 * callable (like a signal) and an object with typed sub-fields, the template
 * can access each field via `address().street`, `address().city`, etc.
 *
 * The `showErrors` flag is forwarded to every `<app-field-errors>` so error
 * visibility stays in sync with the parent form's submit state.
 *
 * Usage in a parent template:
 *   <app-address-form [address]="personForm.address" [showErrors]="validationFailed" />
 */
@Component({
  selector: 'app-address-form',
  imports: [FormField, FieldErrorsComponent],
  templateUrl: './address-form.html',
})
export class AddressFormComponent {
  /** The FieldTree for the nested Address object, passed in from the parent form. */
  address = input.required<FieldTree<Address>>();

  /** Controls whether validation errors are visible (true after a failed submit). */
  showErrors = input(false);
}
