import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import {
  form,
  FormField,
  FormRoot,
  minLength,
  required,
  SchemaPathTree,
  validate,
  validateTree,
} from '@angular/forms/signals';
import { PageWithTitleComponent } from '../../components/page-with-title/page-with-title';
import { FieldErrorsComponent } from '../../components/field-errors/field-errors';
import { Feedback, emptyFeedback } from '../../models/feedback';

// ---------------------------------------------------------------------------
// Custom validators – extracted into standalone functions so they can be
// reused in other schemas and tested in isolation.
// ---------------------------------------------------------------------------

/**
 * Validates that a text field is not just whitespace.
 *
 * `validate(path, fn)` is the core primitive for custom validators.
 * The callback receives a `ctx` (ValidationContext) that exposes:
 *  - `ctx.value()` – the current signal value of this field
 *  - `ctx.valueOf(otherPath)` – the current value of any sibling field
 *
 * Return `null` = valid, return a ValidationError object = invalid.
 */
function validateNotBlank(path: SchemaPathTree<string>) {
  validate(path, (ctx) => {
    if (ctx.value().trim().length > 0) return null;
    return {
      kind: 'blank',
      message: 'This field must not contain only whitespace.',
    };
  });
}

/**
 * Multi-field validator that ensures `name` and `subject` are not identical.
 *
 * Attached at the root level so it can access both fields simultaneously.
 * `validateTree` pins the error to a specific child field via the `field` key,
 * making the error appear in `subject.errors()` rather than only at the
 * top-level `feedbackForm().errors()`.
 *
 */
function validateSubjectDiffersFromName(path: SchemaPathTree<Feedback>) {
  validateTree(path, (ctx) => {
    const name = ctx.fieldTree.name().value().trim().toLowerCase();
    const subject = ctx.fieldTree.subject().value().trim().toLowerCase();

    if (!name || !subject) return null; // let required handle empties
    if (name !== subject) return null;

    return {
      kind: 'subject_equals_name',
      field: ctx.fieldTree.subject, // pins error to the subject field
      message: 'Subject must differ from your name.',
    };
  });
}

/**
 * Example 3 – Feedback Form (Custom & Multi-field Validators)
 *
 * Demonstrates how to go beyond the built-in validators:
 *
 *  • `validate(path, fn)` – attach a custom synchronous validator to a single
 *    field; the function receives a ValidationContext and returns null (valid)
 *    or a ValidationError object
 *  • `validateTree(path, fn)` – multi-field validator attached to a parent node;
 *    the returned error can be pinned to a specific child via the `field` key
 *
 */
@Component({
  selector: 'app-example3-feedback',
  imports: [PageWithTitleComponent, FieldErrorsComponent, FormField, FormRoot, JsonPipe],
  templateUrl: './example3-feedback.html',
})
export class Example3FeedbackPage {
  protected readonly feedback = signal<Feedback>({ ...emptyFeedback });

  protected readonly feedbackForm = form(
    this.feedback,
    (path) => {
      required(path.name, { message: 'Name is required.' });
      validateNotBlank(path.name);

      required(path.subject, { message: 'Subject is required.' });
      minLength(path.subject, 5, { message: 'Subject must be at least 5 characters.' });
      validateNotBlank(path.subject);

      required(path.message, { message: 'Message is required.' });
      minLength(path.message, 20, { message: 'Message must be at least 20 characters.' });
      validateNotBlank(path.message);

      // Multi-field validator pinned to the subject field
      validateSubjectDiffersFromName(path);
    },
    {
      submission: {
        action: async (fieldTree) => {
          this.submitted = true;
          console.log('Feedback sent:', fieldTree().value());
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
    this.feedback.set({ ...emptyFeedback });
    this.submitted = false;
    this.validationFailed = false;
  }
}
