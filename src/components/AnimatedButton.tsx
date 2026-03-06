import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

interface AnimatedButtonProps {
  to?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export default function AnimatedButton({
  to,
  onClick,
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
}: AnimatedButtonProps) {
  const baseClasses =
    'relative inline-flex items-center justify-center px-8 py-4 text-sm font-medium tracking-widest uppercase transition-all duration-300 overflow-hidden group';

  const variants = {
    primary: 'bg-deep-green text-cream-white hover:bg-accent',
    secondary: 'bg-rose-pink text-cream-white hover:bg-accent',
    outline: 'border border-deep-green text-deep-green hover:bg-deep-green hover:text-cream-white',
  };

  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';

  const buttonClasses = `${baseClasses} ${variants[variant]} ${disabledClasses} ${className}`;

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      <motion.div
        className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"
        initial={false}
      />
    </>
  );

  if (to) {
    return (
      <Link to={to} className={buttonClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={buttonClasses}>
      {content}
    </button>
  );
}
