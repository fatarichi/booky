import type { Book } from '../types/books';

interface BookCardProps {
  book: Book;
  onToggleFavorite: (book: Book) => void;
}

export default function BookCard({ book, onToggleFavorite }: BookCardProps) {
  return (
    <article className='flex gap-4'>
      <div className='h-32 w-24 overflow-hidden rounded bg-gray-100 dark:bg-gray-700'>
        {book.coverUrl ? (
          <img
            src={book.coverUrl}
            alt={book.title}
            className='h-full w-full object-cover'
          />
        ) : (
          <div className='flex h-full w-full items-center justify-center text-gray-400'>
            No Image
          </div>
        )}
      </div>

      <div className='flex-1'>
        <h3 className='text-lg font-semibold'>{book.title}</h3>
        <p className='text-sm text-gray-600 dark:text-gray-300'>
          {book.author}
        </p>

        <div className='mt-3 flex items-center justify-between'>
          <div className='text-sm'>⭐ {(book.rating ?? 4.9).toFixed(1)}</div>

          <button
            onClick={() => onToggleFavorite(book)}
            className='rounded-full border px-3 py-1 text-sm dark:border-gray-600'
          >
            Save
          </button>
        </div>
      </div>
    </article>
  );
}
