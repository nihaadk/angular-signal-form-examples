import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home';
import { Example1RegistrationPage } from './pages/example1-registration/example1-registration';
import { Example2AppointmentPage } from './pages/example2-appointment/example2-appointment';
import { Example3FeedbackPage } from './pages/example3-feedback/example3-feedback';
import { Example4NestedFormsPage } from './pages/example4-nested-forms/example4-nested-forms';
import { Example5ArrayFormsPage } from './pages/example5-array-forms/example5-array-forms';
import { Example6CustomControlsPage } from './pages/example6-custom-controls/example6-custom-controls';
import { Example7AsyncValidatorsPage } from './pages/example7-async-validators/example7-async-validators';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'example1', component: Example1RegistrationPage },
  { path: 'example2', component: Example2AppointmentPage },
  { path: 'example3', component: Example3FeedbackPage },
  { path: 'example4', component: Example4NestedFormsPage },
  { path: 'example5', component: Example5ArrayFormsPage },
  { path: 'example6', component: Example6CustomControlsPage },
  { path: 'example7', component: Example7AsyncValidatorsPage },
];
