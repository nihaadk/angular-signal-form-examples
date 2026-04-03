import { Component, input } from '@angular/core';
import { FieldState } from '@angular/forms/signals';

/**
 * Reusable component for displaying Signal Form validation errors.
 *
 * Errors are only rendered after the user has attempted to submit the form
 * and it was invalid – controlled by the `showErrors` input.
 * This prevents showing errors immediately while the user is still typing.
 *
 * Usage:
 *   <app-field-errors [field]="myForm.firstName()" [showErrors]="validationFailed" />
 *
 * - `field`      – the current FieldState (call the field signal: `myForm.firstName()`)
 * - `showErrors` – set to true after a failed submit attempt (e.g. `validationFailed` flag)
 *
 */
@Component({
  selector: 'app-field-errors',
  templateUrl: './field-errors.html',
})
export class FieldErrorsComponent {
  /** The FieldState of the field to display errors for. */
  field = input.required<FieldState<unknown>>();

  /**
   * Controls whether errors are visible.
   * Should be set to `true` after an invalid submit attempt so the user
   * only sees error messages once they have tried to submit the form.
   */
  showErrors = input(false);
}
