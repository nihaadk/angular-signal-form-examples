import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { rxResource } from '@angular/core/rxjs-interop';
import { delay, map, of } from 'rxjs';
import {
  form,
  FormField,
  FormRoot,
  minLength,
  required,
  SchemaPathTree,
  validateAsync,
} from '@angular/forms/signals';
import { PageWithTitleComponent } from '../../components/page-with-title/page-with-title';
import { FieldErrorsComponent } from '../../components/field-errors/field-errors';
import { UserProfile, emptyUserProfile } from '../../models/user-profile';

// ---------------------------------------------------------------------------
// Simulated backend – in a real app this would be an HttpClient call.
// ---------------------------------------------------------------------------

/** Usernames that are already taken on the (simulated) server */
const TAKEN_USERNAMES = ['admin', 'john', 'jane', 'user123'];

/**
 * Simulates an HTTP call that checks whether a username is available.
 * Returns an Observable<boolean> that resolves after a 1.5 s network delay.
 */
function checkUsernameAvailable(username: string) {
  return of(null).pipe(
    delay(1500),
    map(() => !TAKEN_USERNAMES.includes(username.toLowerCase()))
  );
}

// ---------------------------------------------------------------------------
// Async validator function – extracted for reuse and testability.
// ---------------------------------------------------------------------------

/**
 * Async validator that checks username availability against the backend.
 *
 * `validateAsync` requires four mappings:
 *  • `params`     – maps the ValidationContext to the HTTP request parameters
 *  • `factory`    – creates an `rxResource` (or `resource`) from the params;
 *                   Signal Forms will call the factory once per unique params value
 *  • `onSuccess`  – maps the resource result to a ValidationError (or null)
 *  • `onError`    – maps a resource error to a ValidationError
 *
 * While the resource is loading, `field().pending()` is true – the template
 * can use this to show a spinner next to the input.
 *
 * Signal Forms will NOT execute async validators when any synchronous validator
 * for the same field is already failing. This prevents unnecessary HTTP calls
 * (e.g., the availability check won't fire for an empty or too-short username).
 *
 */
function validateUsernameAvailable(path: SchemaPathTree<string>) {
  validateAsync(path, {
    /** Extract the current username value as the request parameter */
    params: (ctx) => ({ username: ctx.value() }),

    /**
     * Create an rxResource that calls our simulated backend.
     * Signal Forms tracks this resource and re-runs it whenever `params` changes.
     */
    factory: (params) =>
      rxResource({
        params,
        stream: (p) => checkUsernameAvailable(p.params.username),
      }),

    /** Map the backend result (boolean) to a ValidationError or null */
    onSuccess: (available: boolean) => {
      if (available) return null;
      return {
        kind: 'username_taken',
        message: 'This username is already taken. Please choose another.',
      };
    },

    /** Map network/server errors to a ValidationError */
    onError: (_error) => ({
      kind: 'username_check_failed',
      message: 'Could not verify username availability. Please try again.',
    }),
  });
}

/**
 * Example 7 – Async Validators
 *
 * Demonstrates asynchronous validation with `validateAsync`:
 *
 *  • Sync validators (`required`, `minLength`) run first; the async validator
 *    is only triggered once all sync validators pass – preventing wasted HTTP calls
 *  • `field().pending()` is true while the resource is loading; the template uses
 *    this to show a loading spinner next to the input
 *  • The result arrives asynchronously; `FormRoot` blocks submission while
 *    `pending()` is true (configurable via `ignoreValidators: 'pending'`)
 *  • `validateAsync` uses `rxResource` from `@angular/core/rxjs-interop` for
 *    reactive HTTP integration
 *
 */
@Component({
  selector: 'app-example7-async-validators',
  imports: [PageWithTitleComponent, FieldErrorsComponent, FormField, FormRoot, JsonPipe],
  templateUrl: './example7-async-validators.html',
})
export class Example7AsyncValidatorsPage {
  protected readonly profile = signal<UserProfile>({ ...emptyUserProfile });

  protected readonly profileForm = form(
    this.profile,
    (path) => {
      // Sync validators run first – async validator is skipped if these fail
      required(path.username, { message: 'Username is required.' });
      minLength(path.username, 3, { message: 'Username must be at least 3 characters.' });

      /**
       * Async validator: checks availability after sync validators pass.
       * Try typing "admin", "john", or "jane" to trigger a taken-username error.
       */
      validateUsernameAvailable(path.username);

      required(path.displayName, { message: 'Display name is required.' });
      minLength(path.displayName, 2, { message: 'Display name must be at least 2 characters.' });

      minLength(path.bio, 10, { message: 'Bio must be at least 10 characters.' });
    },
    {
      submission: {
        /**
         * FormRoot also blocks submission while any validator is `pending`.
         * For async validators `ignoreValidators: 'none'` means the form
         * cannot be submitted until the username check resolves.
         */
        action: async (fieldTree) => {
          this.submitted = true;
          console.log('Profile saved:', fieldTree().value());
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
    this.profile.set({ ...emptyUserProfile });
    this.submitted = false;
    this.validationFailed = false;
  }
}
