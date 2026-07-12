export const paginationUtils = {
  parse: (page: any, limit: any) => ({
    page: Number(page) || 1,
    limit: Number(limit) || 20
  })
};
