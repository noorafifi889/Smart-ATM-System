import React from 'react'
interface InputProps {
  type: string;
  placeholder?: string;
  className?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}       

const Input = ({ type, placeholder ,className ,value , onChange }: InputProps) => {
  return <input type={type} placeholder={placeholder} value={value} onChange={onChange} className= { ` shadow outline-0   py-2 px-3 ${className}` }/>;
};

export default Input