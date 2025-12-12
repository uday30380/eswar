import React from 'react';

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }) {
    const baseClasses = `
    inline-flex items-center justify-center
    font-bold transition-all duration-300
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
    rounded-full
  `;

    const variants = {
        primary: `
      bg-gradient-to-r from-[#C89B45] to-[#B2873E]
      text-white
      hover:shadow-lg hover:-translate-y-0.5
      active:translate-y-0
      focus:ring-[#C89B45]
      shadow-md
    `,
        secondary: `
      border-2 border-[#C89B45]
      text-[#C89B45]
      bg-transparent
      hover:bg-[#C89B45] hover:text-white
      focus:ring-[#C89B45]
    `,
        ghost: `
      text-gray-600
      hover:text-[#C89B45] hover:bg-orange-50
      focus:ring-gray-300
    `
    };

    const sizes = {
        sm: 'px-4 py-1.5 text-sm',
        md: 'px-6 py-2.5 text-base',
        lg: 'px-8 py-3.5 text-lg'
    };

    return (
        <button
            className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
