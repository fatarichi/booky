// import React from 'react';
// import Navbar from './navbar';
// import { useDispatch } from 'react-redux';
// import { toggleFavorite } from '../redux/store/bookSlice';
// import BookCard from '../components/BookCard';
// import { useBooks } from '../hooks/useBooks';
// import type { Book } from '../types/books';

// export default function HomePage() {
//   const [search, setSearch] = React.useState<string>('');
//   const dispatch = useDispatch();

//   const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
//     useBooks(search);

//   const books = data?.pages.flatMap((page) => page.data) ?? [];

//   function handleToggleFavorite(book: Book): void {
//     dispatch(toggleFavorite(book));
//   }

//   return (
//     <div className='min-h-screen bg-slate-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100'>
//       <Navbar />

//       <main className='mx-auto max-w-6xl p-6'>
//         <section className='grid grid-cols-1 gap-6 md:grid-cols-4'>
//           <div className='md:col-span-3'>
//             <div className='mb-6'>
//               <input
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder='Search books'
//                 className='w-full rounded-lg border bg-white p-3 dark:border-gray-700 dark:bg-gray-800'
//               />
//             </div>

//             <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
//               {isLoading ? (
//                 <div>Loading...</div>
//               ) : books.length === 0 ? (
//                 <div>No books found.</div>
//               ) : (
//                 books.map((book) => (
//                   <BookCard
//                     key={book.id}
//                     book={book}
//                     onToggleFavorite={handleToggleFavorite}
//                   />
//                 ))
//               )}
//             </div>

//             <div className='mt-6 flex justify-center'>
//               {hasNextPage ? (
//                 <button
//                   onClick={() => fetchNextPage()}
//                   disabled={isFetchingNextPage}
//                   className='rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700'
//                 >
//                   {isFetchingNextPage ? 'Loading...' : 'Load More'}
//                 </button>
//               ) : (
//                 <span className='text-sm text-gray-500'>End of results</span>
//               )}
//             </div>
//           </div>

//           <aside className='hidden md:block'>
//             <div className='sticky top-6 space-y-6'>
//               <div className='rounded-xl bg-white p-4 shadow dark:bg-gray-800'>
//                 <h4 className='font-semibold'>Popular Authors</h4>
//                 <ul className='mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-300'>
//                   <li>Author name — 5 books</li>
//                 </ul>
//               </div>

//               <div className='rounded-xl bg-white p-4 shadow dark:bg-gray-800'>
//                 <h4 className='font-semibold'>Recommendation</h4>
//                 <div className='mt-3 text-sm text-gray-600 dark:text-gray-300'>
//                   Book Name
//                   <br />
//                   <span className='text-xs text-gray-400'>Author name</span>
//                 </div>
//               </div>
//             </div>
//           </aside>
//         </section>
//       </main>
//     </div>
//   );
// }
