import React from 'react';
import { Sparkles, Info } from 'lucide-react';
import { cn } from '@inf/lib/utils';

interface DemoNoticeProps {
  className?: string;
  message?: string;
}

export const DemoNotice: React.FC<DemoNoticeProps> = ({
  className,
  message = 'Frontend Demonstration Mode — Data is interactive and simulated locally.',
}) => {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 rounded-lg bg-indigo-50/80 border border-indigo-200/80 px-3 py-1.5 text-xs text-indigo-900',
        className
      )}
    >
      <Sparkles className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
      <span>{message}</span>
    </div>
  );
};

