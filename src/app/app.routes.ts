import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./features/feature-routing-module').then(
        (m) => m.FeatureRoutingModule,
      ),
  },
];
