import { Component, computed, signal } from '@angular/core';
import { DecimalPipe, JsonPipe } from '@angular/common';
import {
  form,
  FormField,
  FormRoot,
  min,
  minLength,
  required,
} from '@angular/forms/signals';
import { PageWithTitleComponent } from '../../components/page-with-title/page-with-title';
import { FieldErrorsComponent } from '../../components/field-errors/field-errors';
import { Invoice, InvoiceItem, emptyInvoice, emptyItem } from '../../models/invoice';

/**
 * Example 5 – Invoice Form with Dynamic Array of Items (Array Forms)
 *
 * Demonstrates how Signal Forms handle arrays of objects:
 *
 *  • The array is part of the signal value; Signal Forms build a FieldTree
 *    entry for each index automatically
 *  • Indexed access: `invoiceForm.items[i]` returns the FieldTree for item `i`,
 *    allowing validation per element (e.g. `invoiceForm.items[0].quantity()`)
 *  • To add/remove items: update the signal directly with `.update()`;
 *    the FieldTree adjusts reactively because it is derived from the signal
 *  • `indices` computed signal tracks the current number of items so the
 *    template can loop with `@for (i of indices(); track i)`
 *
 */
@Component({
  selector: 'app-example5-array-forms',
  imports: [PageWithTitleComponent, FieldErrorsComponent, FormField, FormRoot, JsonPipe, DecimalPipe],
  templateUrl: './example5-array-forms.html',
})
export class Example5ArrayFormsPage {
  protected readonly invoice = signal<Invoice>({
    ...emptyInvoice,
    items: [emptyItem()],
  });

  protected readonly invoiceForm = form(
    this.invoice,
    (path) => {
      required(path.customerName, { message: 'Customer name is required.' });
      minLength(path.customerName, 2, { message: 'Name must be at least 2 characters.' });

      // Note: Signal Forms validates every element in the array.
      // `path.items` refers to the whole array; individual elements are
      // accessed via `path.items[i]` inside the template or computed signals.
    },
    {
      submission: {
        action: async (fieldTree) => {
          this.submitted = true;
          console.log('Invoice saved:', fieldTree().value());
          return null;
        },
        ignoreValidators: 'none',
        onInvalid: () => {
          this.validationFailed = true;
        },
      },
    },
  );

  /**
   * Computed array of indices (0, 1, 2, …) derived from the current item count.
   * Used in the template `@for` loop so Angular can track by index.
   * Recalculated automatically whenever `invoice().items.length` changes.
   */
  protected readonly indices = computed(() =>
    Array.from({ length: this.invoice().items.length }, (_, i) => i)
  );

  /**
   * Computed total price: sum of (quantity × unitPrice) for all items.
   * Reactive – updates on every keystroke because `invoice` is a signal.
   */
  protected readonly total = computed(() =>
    this.invoice().items.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0
    )
  );

  /** Add a new empty item to the array */
  protected addItem(): void {
    this.invoice.update((inv) => ({
      ...inv,
      items: [...inv.items, emptyItem()],
    }));
  }

  /**
   * Remove the item at the given index.
   * The FieldTree for all subsequent indices is rebuilt automatically
   * because Signal Forms derive their structure from the signal value.
   */
  protected removeItem(index: number): void {
    this.invoice.update((inv) => ({
      ...inv,
      items: inv.items.filter((_, i) => i !== index),
    }));
  }

  protected submitted = false;
  protected validationFailed = false;

  protected reset(): void {
    this.invoice.set({ ...emptyInvoice, items: [emptyItem()] });
    this.submitted = false;
    this.validationFailed = false;
  }
}
