import { Component, input, model } from '@angular/core';
import { ValidationError } from '@angular/forms/signals';

/**
 * StarRatingComponent – a Custom Form Control for Signal Forms.
 *
 * To integrate with the `[formField]` directive a component must implement the
 * `FormValueControl<TValue>` contract from `@angular/forms/signals`:
 *
 *  Required:
 *   • `value = model<TValue>()` – a ModelSignal kept in sync with the FieldTree;
 *     FormField writes the current field value into it and reads user changes back
 *
 *  Optional (FormUiControl):
 *   • `errors`   – receives ValidationError[] from the bound field automatically
 *   • `disabled` – receives the disabled state; used here to prevent interaction
 *   • `invalid`  – receives the invalid state; used for visual feedback
 *
 * Because `FormField` detects these inputs by name, the directive automatically
 * keeps them in sync – no manual wiring needed in the parent template.
 *
 * Usage:
 *   <app-star-rating [formField]="reviewForm.rating" />
 *
 */
@Component({
  selector: 'app-star-rating',
  templateUrl: './star-rating.html',
})
export class StarRatingComponent {
  /**
   * The only required property of FormValueControl<T>.
   * FormField writes the current field value here and subscribes to changes.
   */
  readonly value = model<number>(0);

  /** Optional: FormField feeds errors here automatically */
  readonly errors = input<readonly ValidationError[]>([]);

  /** Optional: FormField feeds the disabled state here automatically */
  readonly disabled = input<boolean>(false);

  /** Optional: FormField feeds the invalid state here automatically */
  readonly invalid = input<boolean>(false);

  /** All possible star values */
  protected readonly stars = [1, 2, 3, 4, 5];

  protected rate(star: number): void {
    if (!this.disabled()) {
      this.value.set(star);
    }
  }
}
