import React from "react";

interface ButtonProps {
  text: string;
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
}

const Button = ({ text, className, onClick ,disabled }: ButtonProps) => {
  return (
    <button
      disabled={disabled} 
      type="submit"
      className={`bg-blue-500 py-2 px-3 text-white rounded  hover:bg-blue-300 ${className}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
};

export default Button;
