import React, { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
}

export const Button: React.FC<ButtonProps> = ({
    children,
    className = "",
    variant = "primary",
    size = "md",
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center rounded-full font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary: "bg-primary text-secondary hover:bg-secondary hover:text-white focus:ring-primary shadow-sm hover:shadow-md active:scale-95",
        secondary: "bg-secondary text-white hover:bg-primary hover:text-secondary focus:ring-secondary shadow-sm hover:shadow-md active:scale-95",
        outline: "border-2 border-primary text-secondary hover:bg-primary hover:text-secondary focus:ring-primary active:scale-95",
        ghost: "text-secondary hover:bg-primary/20 hover:text-secondary-dark",
    };

    const sizes = {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-base",
        lg: "h-14 px-8 text-lg",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};
