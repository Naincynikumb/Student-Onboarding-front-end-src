import { KeycloakConfig } from "keycloak-js";

export const keycloakConfig: KeycloakConfig = {
  url: 'http://localhost:8080',
  realm: 'student_onboarding',
  clientId: 'student_onboarding_frontend',
};
