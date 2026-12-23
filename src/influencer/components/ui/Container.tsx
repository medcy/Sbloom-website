import React from 'react';
import { cn } from '@inf/lib/utils';

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const Container: React.FC<ContainerProps> = ({ children, className, ...props }) => (
  <div
    className={cn('mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full', className)}
    {...props}
  >
    {children}
  </div>
);

