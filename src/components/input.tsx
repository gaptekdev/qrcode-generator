import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label: string;
  helperText?: string;
  isTextArea?: boolean;
}

export const Input: React.FC<InputProps> = ({ 
  label, 
  helperText, 
  isTextArea = false, 
  className = '', 
  ...props 
}) => {
  const inputClasses = `
    w-full px-4 py-2.5 rounded-lg border border-slate-200 
    bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 
    transition-all duration-200 outline-none text-slate-700
    ${className}
  `;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-sm font-semibold text-slate-700 ml-0.5">
        {label}
      </label>
      {isTextArea ? (
        <textarea 
          {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)} 
          className={`${inputClasses} min-h-[100px] resize-none`}
        />
      ) : (
        <input 
          {...(props as React.InputHTMLAttributes<HTMLInputElement>)} 
          className={inputClasses}
        />
      )}
      {helperText && (
        <span className="text-xs text-slate-400 ml-0.5">
          {helperText}
        </span>
      )}
    </div>
  );
};
