import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: "sm" | "md" | "lg" | "xl";
  centered?: boolean;
}

const Container = ({
  children,
  className = "",
  maxWidth = "lg",
  centered = true,
}: ContainerProps) => {
  const maxWidthClass = {
    sm: "max-w-2xl",
    md: "max-w-4xl",
    lg: "max-w-6xl",
    xl: "max-w-7xl",
  }[maxWidth];

  return (
    <div
      className={`${maxWidthClass} ${
        centered ? "mx-auto" : ""
      } px-4 ${className}`}
    >
      {children}
    </div>
  );
};

export default Container;
