import { Routes } from '@angular/router';
import { PlanetListComponent } from './features/planets/pages/planet-list/planet-list.component';

export const routes: Routes = [
  { path: '', redirectTo: '/planets', pathMatch: 'full' },
  { path: 'planets', component: PlanetListComponent }
];
