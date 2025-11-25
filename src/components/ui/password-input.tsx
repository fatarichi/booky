import * as React from 'react';
import { Eye, EyeOff } from 'lucide-react';

export const PasswordInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => {
  const [show, setShow] = React.useState(false);

  return (
    <div className='relative'>
      <input
        ref={ref}
        type={show ? 'text' : 'password'}
        className={`border-input bg-background ring-offset-background placeholder:text-muted-foreground flex h-10 w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        {...props}
      />
      <button
        type='button'
        onClick={() => setShow(!show)}
        className='text-muted-foreground absolute top-1/2 right-3 -translate-y-1/2 text-sm'
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
});

PasswordInput.displayName = 'PasswordInput';
