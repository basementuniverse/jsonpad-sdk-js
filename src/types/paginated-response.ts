export type PaginatedResponse<T = any> = {
  /**
   * The page number, starting at 1
   */
  page: number;

  /**
   * The most results on a page
   */
  limit: number;

  /**
   * How many results there are on every page together
   */
  total: number;

  /**
   * How many pages there are
   */
  pages: number;

  data: T[];
};
