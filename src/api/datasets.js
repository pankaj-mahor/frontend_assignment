import api from './instance.js';

/**
 * Build query params for dataset search.
 * API expects lowercase param names: geography, sectors, tags, formats, page, size, sort, order, query.
 */
export function buildSearchParams(params) {
  const searchParams = new URLSearchParams();
  const {
    query = '',
    geography = '',
    sectors = '',
    tags = '',
    formats = '',
    page = 1,
    size = 10,
    sort = 'recent',
    order = 'desc',
  } = params;

  if (query?.trim()) searchParams.set('query', query.trim());
  if (geography) searchParams.set('Geography', geography);
  if (sectors) searchParams.set('sectors', sectors);
  if (tags) searchParams.set('tags', tags);
  if (formats) searchParams.set('formats', formats);
  searchParams.set('page', String(page));
  searchParams.set('size', String(size));
  if (sort) searchParams.set('sort', sort);
  if (order) searchParams.set('order', order);

  return searchParams.toString();
}

/**
 * Fetch datasets with filters and pagination.
 * @param {Object} params - search params
 * @returns {Promise<{ results: Array, total: number, aggregations: Object }>}
 */
export async function fetchDatasets(params = {}) {
  const queryString = buildSearchParams(params);
  const url = queryString ? `/?${queryString}` : '/';
  const { data } = await api.get(url);
  return data;
}
