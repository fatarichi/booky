export default function Navbar() {
  return (
    <header className='w-full bg-white shadow-sm dark:bg-gray-900'>
      <div className='mx-auto flex max-w-6xl items-center justify-between px-6 py-4'>
        <h1 className='text-2xl font-bold'>Booky</h1>

        <nav className='flex items-center gap-4 text-sm'>
          <button className='rounded px-3 py-1 transition hover:bg-gray-100 dark:hover:bg-gray-800'>
            Login
          </button>
          <button className='rounded bg-blue-600 px-3 py-1 text-white transition hover:bg-blue-700'>
            Register
          </button>
        </nav>
      </div>
    </header>
  );
}
