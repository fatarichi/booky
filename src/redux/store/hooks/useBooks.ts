// import { useInfiniteQuery } from '@tanstack/react-query';
// import type { InfiniteData } from '@tanstack/react-query';
// import axios from 'axios';
// import type { Book } from '../types/books';

// const API_BASE = import.meta.env.VITE_API_BASE_URL;
// const BOOKS_PER_PAGE = 10;

// interface BooksResponse {
//   data: Book[];
//   meta: {
//     page: number;
//     totalPages: number;
//   };
// }

// interface FetchBooksParams {
//   pageParam: number;
//   query: string;
// }

// async function fetchBooks({
//   pageParam,
//   query,
// }: FetchBooksParams): Promise<BooksResponse> {
//   const url = `${API_BASE}/api/books?page=${pageParam}&limit=${BOOKS_PER_PAGE}&q=${encodeURIComponent(query)}`;
//   const res = await axios.get<BooksResponse>(url);
//   return res.data;
// }

// export function useBooks(search: string) {
//   return useInfiniteQuery<
//     BooksResponse,
//     Error,
//     InfiniteData<BooksResponse>,
//     [string, string],
//     number
//   >({
//     queryKey: ['books', search],
//     queryFn: ({ pageParam }) =>
//       fetchBooks({
//         pageParam: pageParam ?? 1,
//         query: search,
//       }),
//     initialPageParam: 1,
//     getNextPageParam: (lastPage) =>
//       lastPage.meta.page < lastPage.meta.totalPages
//         ? lastPage.meta.page + 1
//         : undefined,
//   });
// }
