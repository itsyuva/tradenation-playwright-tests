export const URLS = {
  HOME: 'https://tradenation.com/en-gb/markets/#forex',
  LOGIN: 'https://tradenation.com/login',
} as const;

export const VIEWPORTS = {
  DESKTOP: {
    width: 1280,
    height: 800,
  },
} as const;

export const TIMEOUTS = {
  DEFAULT: 15000,
  NAVIGATION: 30000,
  SHORT: 5000,
} as const;

export const TEST_DATA = {
  INVALID_CREDENTIALS: {
    email: 'invalid.test@example.com',
    password: 'InvalidPassword123!',
  },
} as const;
