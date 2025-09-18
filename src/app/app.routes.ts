import { Routes } from '@angular/router';
import { EmpleadosComponent } from './empleados/empleados';
import { EmpleadoFormComponent } from './empleado-form/empleado-form';

export const appRoutes: Routes = [
  { path: 'empleados', component: EmpleadosComponent },
  { path: 'empleado-form', component: EmpleadoFormComponent },
  { path: '', redirectTo: 'empleados', pathMatch: 'full' }
];