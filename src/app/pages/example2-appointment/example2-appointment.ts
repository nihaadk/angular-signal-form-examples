import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import {
  applyWhenValue,
  debounce,
  disabled,
  form,
  FormField,
  FormRoot,
  minLength,
  required,
  schema,
} from '@angular/forms/signals';
import { PageWithTitleComponent } from '../../components/page-with-title/page-with-title';
import { FieldErrorsComponent } from '../../components/field-errors/field-errors';
import { Appointment, emptyAppointment } from '../../models/appointment';

/**
 * Schema for the extra rules that apply only when the appointment is urgent.
 *
 * Defined outside the component so it can be reused or tested independently.
 */
const urgentSchema = schema<Appointment>((path) => {
  required(path.urgentReason, { message: 'Please describe why this is urgent.' });
  minLength(path.urgentReason, 10, { message: 'Reason must be at least 10 characters.' });
});

/**
 * Example 2 – Appointment Booking (Conditional Validation)
 *
 * Demonstrates more advanced Signal Form features:
 *
 *  • `debounce(path, ms)` – delays processing user input; useful to avoid
 *    triggering validation on every single keystroke
 *  • `disabled(path, predicate)` – disables a field (and its bound input) based
 *    on a reactive condition; the predicate is re-evaluated whenever its
 *    dependencies change
 *  • `applyWhenValue(path, predicate, schema)` – conditionally applies a whole
 *    sub-schema; here the urgentSchema is only active when `urgent` is true
 *
 */
@Component({
  selector: 'app-example2-appointment',
  imports: [PageWithTitleComponent, FieldErrorsComponent, FormField, FormRoot, JsonPipe],
  templateUrl: './example2-appointment.html',
})
export class Example2AppointmentPage {
  protected readonly appointment = signal<Appointment>({ ...emptyAppointment });

  protected readonly appointmentForm = form(
    this.appointment,
    (path) => {
      // Debounce all fields by 300 ms so validation runs after the user pauses
      debounce(path, 300);

      required(path.name, { message: 'Name is required.' });
      minLength(path.name, 2, { message: 'Name must be at least 2 characters.' });
      required(path.date, { message: 'Please choose a date.' });

      /**
       * Disable `urgentReason` when `urgent` is false.
       * The FormField directive automatically sets the <input> to disabled.
       */
      disabled(path.urgentReason, (ctx) => !ctx.valueOf(path.urgent));

      /**
       * Conditionally apply the urgentSchema.
       * `applyWhenValue` re-evaluates the predicate reactively whenever
       * the value of `path.urgent` changes.
       */
      applyWhenValue(path, (value) => value.urgent, urgentSchema);
    },
    {
      submission: {
        action: async (fieldTree) => {
          this.submitted = true;
          console.log('Appointment booked:', fieldTree().value());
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
    this.appointment.set({ ...emptyAppointment });
    this.submitted = false;
    this.validationFailed = false;
  }
}
