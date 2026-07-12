export const authValidator = {
  login: (payload: any) => {
    return Boolean(payload?.email && payload?.password);
  },
  register: (payload: any) => {
    return Boolean(payload?.email && payload?.password && payload?.name);
  }
};
