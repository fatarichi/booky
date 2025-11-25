import { useEffect } from 'react';

export function SimpleToast({
  message,
  type = 'error',
  onClose,
}: {
  message: string;
  type?: 'error' | 'success';
  onClose: () => void;
}) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className='fixed top-5 left-1/2 z-50 -translate-x-1/2'>
      <div
        className={`rounded-md px-4 py-2 text-white shadow-lg ${
          type === 'error' ? 'bg-red-600' : 'bg-green-600'
        }`}
      >
        {message}
      </div>
    </div>
  );
}
