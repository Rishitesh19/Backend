export const jwtUtils = {
  sign: (payload: object, secret: string) => 'token',
  verify: (token: string, secret: string) => ({})
};
