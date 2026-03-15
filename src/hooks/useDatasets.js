import { useQuery } from '@tanstack/react-query';
import { fetchDatasets } from '../api/datasets.js';

const QUERY_KEY = ['datasets'];

/**
 * Build query key for react-query from filter state.
 */
export function datasetsQueryKey(filters) {
  return [...QUERY_KEY, filters];
}

/**
 * Fetches dataset list and aggregations (for filters).
 * Share the returned data with Grid/List and Filter components.
 *
 * @param {Object} filters - { query, Geography, sectors, tags, formats, page, size, sort, order }
 * @returns {UseQueryResult<{ results: Array, total: number, aggregations: Object }>}
 */
export function useDatasets(filters = {}) {
  const {
    query = '',
    geography = '',
    sectors = '',
    tags = '',
    formats = '',
    page = 1,
    size = 9,
    sort = 'recent',
    order = 'desc',
  } = filters;

  const queryParams = {
    query,
    geography,
    sectors,
    tags,
    formats,
    page,
    size,
    sort,
    order,
  };

  return useQuery({
    queryKey: datasetsQueryKey(queryParams),
    queryFn: () => fetchDatasets(queryParams),
    placeholderData: (previousData) => previousData,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}
