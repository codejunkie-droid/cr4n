'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'sale' | 'new' | 'stock' | 'out' | 'category';
  className?: string;
}

export function Badge({ children, variant = 'category', className }: BadgeProps) {
  return (
    <span
      className={cn('badge', `badge-${variant}`, className)}
    >
      {children}
    </span>
  );
}

export default Badge;
