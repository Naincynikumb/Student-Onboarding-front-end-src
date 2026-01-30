// import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { routes } from './app/app.routes';

import { KeycloakService, provideKeycloak } from 'keycloak-angular';
import { keycloakConfig } from './app/keycloak.config';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';

function initializeKeycloak(keycloak: KeycloakService) {
  return () =>
    keycloak.init({
      config: keycloakConfig,
      initOptions: {
        onLoad: 'login-required',     // auto redirect to keycloak login
        checkLoginIframe: false,
        pkceMethod: 'S256',           // PKCE for SPA (recommended)
      },
    });
}

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi()),
    provideKeycloak({
      config: keycloakConfig,
      initOptions: {
        onLoad: 'login-required',
        checkLoginIframe: false,
        pkceMethod: 'S256',
      },
    }),
  ],
});
