import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface ExampleCard {
  route: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
})
export class HomePage {
  constructor(private readonly router: Router) {}

  protected readonly examples: ExampleCard[] = [
    {
      route: '/example1',
      title: 'Example 1 – Basic Signal Form',
      description: 'A user registration form that shows how to set up a Signal Form with built-in validators like required, minLength, and email.',
    },
    {
      route: '/example2',
      title: 'Example 2 – Conditional Validation',
      description: 'An appointment booking form where fields are enabled and validation rules activate dynamically based on other field values.',
    },
    {
      route: '/example3',
      title: 'Example 3 – Custom Validators',
      description: 'A feedback form with hand-written validators: a single-field blank check and a cross-field validator that compares two fields.',
    },
    {
      route: '/example4',
      title: 'Example 4 – Nested Forms',
      description: 'A person form with a fully validated nested address object, showing how schemas compose and how to navigate deep FieldTrees.',
    },
    {
      route: '/example5',
      title: 'Example 5 – Array Forms',
      description: 'An invoice builder where line items can be added and removed dynamically, with per-item validation and a live total.',
    },
    {
      route: '/example6',
      title: 'Example 6 – Custom Form Control',
      description: 'A star-rating component that plugs into Signal Forms via the FormValueControl contract, used just like a native input.',
    },
    {
      route: '/example7',
      title: 'Example 7 – Async Validators',
      description: 'A profile form that checks username availability against a simulated backend, showing pending state and async error handling.',
    },
  ];

  protected open(route: string): void {
    this.router.navigate([route]);
  }
}
