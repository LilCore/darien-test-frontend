export const COOKIE_USER_KEY = 'user';
export const COOKIE_TOKEN_KEY = 'token';

export type User = {
  id?: string;
  name: string;
  lastName: string;
  email: string;
  password?: string;
};
