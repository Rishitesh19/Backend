export const bcryptUtils = {
  hash: async (value: string) => `hashed-${value}`,
  compare: async (value: string, hashed: string) => hashed === `hashed-${value}`
};
