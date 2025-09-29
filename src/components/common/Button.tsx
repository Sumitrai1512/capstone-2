import React from 'react';

interface ButtonProps {
  title: string;
  onClick: () => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({ 
  title, 
  onClick, 
  className = '', 
  disabled = false, 
  type = 'button' 
}) => {
  // Logic-based color scheme
  const getButtonStyle = () => {
    if (title.toLowerCase().includes('log in') || title.toLowerCase().includes('sign in')) {
      return 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl';
    } else if (title.toLowerCase().includes('sign up') || title.toLowerCase().includes('create')) {
      return 'bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white shadow-lg hover:shadow-xl';
    } else if (title.toLowerCase().includes('log out') || title.toLowerCase().includes('logout')) {
      return 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-lg hover:shadow-xl';
    } else {
      return 'bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white shadow-lg hover:shadow-xl';
    }
  };

  return (
    <button 
      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${getButtonStyle()} ${className}`}
      onClick={onClick}
      disabled={disabled}
      type={type}
    >
      {title}
    </button>
  );
};

export default Button;
