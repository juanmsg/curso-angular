import { InjectionToken } from '@angular/core';

export interface AppConfigSettings {
  apiEndpoint: string;
  appName: string;
}

export const APP_CONFIG = new InjectionToken<AppConfigSettings>('APP_CONFIG');
export const DESTINOS_API_URL = new InjectionToken<string>('DESTINOS_API_URL');
