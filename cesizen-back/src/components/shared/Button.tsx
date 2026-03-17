// src/components/Button.tsx
import React from "react";

interface ButtonProps {
  texte: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  name?: string  
}

const Button: React.FC<ButtonProps> = ({
  texte,
  onClick,
  type = "button",
  disabled = false,
  className = ""}) => {
  const baseClasses = "mx-auto block px-4 py-2 rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2"; // ← Centré !
  const enabledClasses = "bg-green-600 text-white hover:bg-green-700 focus:ring-green-500";
  const disabledClasses = "bg-gray-400 text-gray-700 cursor-not-allowed";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${disabled ? disabledClasses : enabledClasses} ${className}`}
    >
      {texte}
    </button>
  );
};

export default Button;
