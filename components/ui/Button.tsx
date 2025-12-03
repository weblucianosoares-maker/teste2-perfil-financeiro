import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'white';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "py-3 px-6 rounded-md font-semibold transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-panther-blue hover:bg-panther-light text-white shadow-lg shadow-blue-500/30",
    secondary: "bg-panther-light hover:bg-panther-blue text-white",
    outline: "bg-transparent border-2 border-panther-blue text-panther-blue hover:bg-panther-blue hover:text-white",
    ghost: "bg-transparent text-panther-blue hover:bg-blue-50",
    white: "bg-white text-panther-blue hover:bg-gray-100 shadow-lg"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};