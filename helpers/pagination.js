/**
 * Paginate an array of items.
 *
 * @template T
 * @param {T[]} items - The source array of items.
 * @param {Object} [options]
 * @param {number} [options.page=1] - 1-based page number.
 * @param {number} [options.perPage=6] - Number of items per page.
 * @param {boolean} [options.reverse=false] - Whether to reverse the order (last item first).
 * @returns {{
 *   items: T[],
 *   currentPage: number,
 *   perPage: number,
 *   totalItems: number,
 *   totalPages: number,
 *   hasPrevious: boolean,
 *   hasNext: boolean,
 * }}
 */
export function paginate(items = [], { page = 1, perPage = 6, reverse = false } = {}) {
    const list = Array.isArray(items)
        ? (reverse ? [...items].reverse() : [...items])
        : [];
    const safePerPage = Math.max(1, Math.floor(Number(perPage) || 6));
    const totalItems = list.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / safePerPage));
    const parsedPage = Math.floor(Number(page) || 1);
    const currentPage = Math.min(Math.max(1, parsedPage), totalPages);
    const startIndex = (currentPage - 1) * safePerPage;

    return {
        items: list.slice(startIndex, startIndex + safePerPage),
        currentPage,
        perPage: safePerPage,
        totalItems,
        totalPages,
        hasPrevious: currentPage > 1,
        hasNext: currentPage < totalPages,
    };
}
