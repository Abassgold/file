import React, { forwardRef } from 'react';
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
}
const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  fullWidth = true,
  ...props
}, ref) => {
  return <div className={`mb-4 ${fullWidth ? 'w-full' : ''}`}>
        {label && <label className="block text-sm font-medium text-gray-300 mb-1">
            {label}
          </label>}
        <input ref={ref} className={`bg-gray-700 text-white rounded-md border ${error ? 'border-red-500' : 'border-gray-600'} focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5`} {...props} />
        {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
      </div>;
});
Input.displayName = 'Input';
export default Input;