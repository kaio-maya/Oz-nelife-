
import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className }) => {
    return (
        <div className={`bg-white rounded-xl shadow-md overflow-hidden transition-shadow hover:shadow-lg ${className}`}>
            {children}
        </div>
    );
};

export const CardContent: React.FC<CardProps> = ({ children, className }) => {
    return (
        <div className={`p-6 ${className}`}>
            {children}
        </div>
    );
};

export const CardHeader: React.FC<CardProps> = ({ children, className }) => {
    return (
        <div className={`p-6 border-b border-gray-200 ${className}`}>
            {children}
        </div>
    );
};

export const CardTitle: React.FC<CardProps> = ({ children, className }) => {
    return (
        <h3 className={`text-lg font-semibold leading-6 text-gray-900 ${className}`}>
            {children}
        </h3>
    );
};

export const CardDescription: React.FC<CardProps> = ({ children, className }) => {
    return (
        <p className={`mt-1 text-sm text-gray-500 ${className}`}>
            {children}
        </p>
    );
};


export const CardFooter: React.FC<CardProps> = ({ children, className }) => {
    return (
        <div className={`p-6 bg-gray-50 border-t border-gray-200 ${className}`}>
            {children}
        </div>
    );
};
