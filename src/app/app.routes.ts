import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';

const authGuard = async () => {
  const keycloak = inject(KeycloakService);

  const loggedIn = await keycloak.isLoggedIn();
  if (!loggedIn) {
    await keycloak.login(); // redirects to Keycloak
    return false;
  }
  return true;
};

export const routes: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/student-list/student-list').then(
        (m) => m.StudentList
      ),
  },
];
