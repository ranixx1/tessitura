import { Routes } from '@angular/router';

import { roleGuard } from '../../core/guards/role-guard';
import { ROLES } from '../../core/constants/roles.constants';
import { AdminLayoutComponent } from './admin-layout';
import { UsersManagementComponent } from './pages/users/users-management';
import { TimeManagementComponent } from './pages/times/times-management';
import { PortalsManagementComponent } from './pages/portals/portals-management';


export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [roleGuard],
    data: { roles: [ROLES.ADMIN, ROLES.SUPERADMIN] },
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'users' },
      { path: 'users', component: UsersManagementComponent },
      { path: 'times', component: TimeManagementComponent },
      {path: 'portals', component: PortalsManagementComponent}
    ],
  },
];