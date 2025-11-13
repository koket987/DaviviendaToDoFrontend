import { LogLevel } from '@azure/msal-browser';

const ENTRA_CLIENT_ID = '25d711d9-cc2d-44fe-a07b-084b33456ad5';
const ENTRA_TENANT_ID = 'deca26fd-d64e-49f4-95ed-87ecaf3e0e47';
const REDIRECT_URI = 'http://localhost:3000';
const BACKEND_CLIENT_ID = '367cb4d7-b06d-4fa5-9dd5-fcb48ee748e8';

export const msalConfig = {
  auth: {
    clientId: ENTRA_CLIENT_ID,
    authority: `https://login.microsoftonline.com/${ENTRA_TENANT_ID}`,
    redirectUri: REDIRECT_URI,
    postLogoutRedirectUri: '/',
    navigateToLoginRequestUrl: false,
  },
  cache: {
    cacheLocation: 'sessionStorage',
    storeAuthStateInCookie: false,
  },
  system: {
    loggerOptions: {
      loggerCallback: (level, message, containsPii) => {
        if (containsPii) return;
        switch (level) {
          case LogLevel.Error:
            console.error(message);
            return;
          case LogLevel.Info:
            console.info(message);
            return;
          case LogLevel.Verbose:
            console.debug(message);
            return;
          case LogLevel.Warning:
            console.warn(message);
            return;
          default:
            return;
        }
      },
    },
  },
};

export const loginRequest = {
  scopes: ['openid', 'profile', 'email', 'User.Read'],
};

export const apiRequest = {
  scopes: [`api://${BACKEND_CLIENT_ID}/access_as_user`],
};
