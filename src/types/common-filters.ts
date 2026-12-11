/**
 * Filters that the endpoints for fetching a page of lists, items, indexes or
 * identities all accept
 */
export type CommonFilters = {
  /**
   * Only fetch resources with this text in them, ignoring case. Which fields
   * it looks at depends on the resource: names, path names and descriptions
   * for lists and indexes, aliases and descriptions for items, and names and
   * display names for identities
   */
  search: string;

  /**
   * Only fetch resources created at or after this date and time
   */
  createdAfter: Date | string;

  /**
   * Only fetch resources created before this date and time
   */
  createdBefore: Date | string;

  /**
   * Only fetch resources last updated at or after this date and time
   */
  updatedAfter: Date | string;

  /**
   * Only fetch resources last updated before this date and time
   */
  updatedBefore: Date | string;
};
