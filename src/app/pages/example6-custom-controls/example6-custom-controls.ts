import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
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
import { StarRatingComponent } from '../../components/star-rating/star-rating';

interface ProductReview {
  reviewerName: string;
  title: string;
  rating: number;
  comment: string;
}

const emptyReview: ProductReview = {
  reviewerName: '',
  title: '',
  rating: 0,
  comment: '',
};

/**
 * Example 6 – Custom Form Controls
 *
 * Demonstrates how to build a component that integrates natively with
 * `[formField]` by implementing the `FormValueControl<T>` contract:
 *
 *  • The custom control (`StarRatingComponent`) declares a `value = model<number>(0)`
 *    – this is the only required property of the contract
 *  • Optional inputs (`errors`, `disabled`, `invalid`) are declared so that
 *    `FormField` can keep them in sync with the FieldTree automatically
 *  • In the parent template the control is used exactly like a native input:
 *    `<app-star-rating [formField]="reviewForm.rating" />`
 *  • Validation for the custom control is defined in the schema like any other
 *    field – the control doesn't need to know about validation rules
 *
 */
@Component({
  selector: 'app-example6-custom-controls',
  imports: [
    PageWithTitleComponent,
    FieldErrorsComponent,
    StarRatingComponent,
    FormField,
    FormRoot,
    JsonPipe,
  ],
  templateUrl: './example6-custom-controls.html',
})
export class Example6CustomControlsPage {
  protected readonly review = signal<ProductReview>({ ...emptyReview });

  protected readonly reviewForm = form(
    this.review,
    (path) => {
      required(path.reviewerName, { message: 'Your name is required.' });
      minLength(path.reviewerName, 2, { message: 'Name must be at least 2 characters.' });

      required(path.title, { message: 'Review title is required.' });
      minLength(path.title, 5, { message: 'Title must be at least 5 characters.' });

      /**
       * Validation for the custom star-rating control.
       * `min(path.rating, 1)` ensures the user selected at least one star.
       * The schema knows nothing about how the rating is rendered – the
       * FormValueControl contract decouples UI from validation logic.
       */
      min(path.rating, 1, { message: 'Please select at least 1 star.' });

      required(path.comment, { message: 'Comment is required.' });
      minLength(path.comment, 10, { message: 'Comment must be at least 10 characters.' });
    },
    {
      submission: {
        action: async (fieldTree) => {
          this.submitted = true;
          console.log('Review submitted:', fieldTree().value());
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
    this.review.set({ ...emptyReview });
    this.submitted = false;
    this.validationFailed = false;
  }
}
