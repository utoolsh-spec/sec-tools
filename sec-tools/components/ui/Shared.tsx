import React from 'react';
import { Copy, Check } from 'lucide-react';
import { Language } from '../../types';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', icon, ...props }) => {
  const baseStyles = "inline-flex items-center justify-center px-4 py-2 font-mono text-sm uppercase tracking-wider transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-cyber-primary text-cyber-black hover:bg-cyber-primaryDim font-bold shadow-[0_0_10px_rgba(0,255,65,0.4)]",
    outline: "border border-cyber-primary text-cyber-primary hover:bg-cyber-primary/10",
    ghost: "text-gray-400 hover:text-cyber-primary hover:bg-white/5",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
};

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  copyable?: boolean;
  lang?: Language;
}

export const TextArea: React.FC<TextAreaProps> = ({ label, copyable, lang = 'en', className = '', value, ...props }) => {
  const [copied, setCopied] = React.useState(false);

  const t = {
    en: { copy: 'COPY', copied: 'COPIED' },
    zh: { copy: '复制', copied: '已复制' }
  };

  const handleCopy = () => {
    if (typeof value === 'string' && value) {
      navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-col space-y-2 w-full">
      <div className="flex justify-between items-center">
        {label && <label className="text-xs uppercase tracking-widest text-cyber-primary/80 font-display">{label}</label>}
        {copyable && value && (
          <button 
            onClick={handleCopy} 
            className="text-xs flex items-center text-cyber-primary hover:text-white transition-colors"
          >
            {copied ? <Check size={14} className="mr-1" /> : <Copy size={14} className="mr-1" />}
            {copied ? t[lang].copied : t[lang].copy}
          </button>
        )}
      </div>
      <textarea
        className={`w-full bg-cyber-black/50 border border-cyber-slate text-cyber-primary p-3 font-mono text-sm focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary outline-none transition-all resize-y min-h-[120px] ${className}`}
        value={value}
        {...props}
      />
    </div>
  );
};

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label?: string }> = ({ label, className = '', ...props }) => (
  <div className="flex flex-col space-y-1 w-full">
    {label && <label className="text-xs uppercase tracking-widest text-gray-500 font-display">{label}</label>}
    <input
      className={`bg-cyber-black/50 border border-cyber-slate text-gray-200 px-3 py-2 font-mono text-sm focus:border-cyber-primary outline-none transition-all ${className}`}
      {...props}
    />
  </div>
);

export const Card: React.FC<{ children: React.ReactNode; title: string; className?: string }> = ({ children, title, className = '' }) => (
  <div className={`bg-cyber-dark/80 backdrop-blur-md border border-cyber-slate/50 p-6 flex flex-col space-y-4 relative overflow-hidden group ${className}`}>
    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyber-primary opacity-50 group-hover:opacity-100 transition-opacity"></div>
    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-cyber-primary opacity-50 group-hover:opacity-100 transition-opacity"></div>
    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyber-primary opacity-50 group-hover:opacity-100 transition-opacity"></div>
    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyber-primary opacity-50 group-hover:opacity-100 transition-opacity"></div>
    
    <h2 className="text-xl font-display text-white uppercase tracking-wider flex items-center before:content-['>_'] before:mr-2 before:text-cyber-primary">
      {title}
    </h2>
    {children}
  </div>
);