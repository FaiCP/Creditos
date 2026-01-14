import { Routes } from '@angular/router';
import { Dashboard } from './dashboard';
import { AccountManagement } from './account-management';
import { LoanManagement } from './loan-management';

export const routes: Routes = [
    { path: 'dashboard', component: Dashboard },
    { path: 'accounts', component: AccountManagement },
    { path: 'loans', component: LoanManagement },
    { path: '', redirectTo: '/dashboard', pathMatch: 'full' }
];
