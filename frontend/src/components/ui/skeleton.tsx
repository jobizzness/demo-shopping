/**
 * Skeleton Loader Component
 * 
 * Reusable skeleton loading component for better UX
 * Creates animated placeholder while content loads
 */

import { cn } from '../../lib/utils';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> { }

export function Skeleton({ className, ...props }: SkeletonProps) {
    return (
        <div
            className={cn('animate-pulse rounded-md bg-muted', className)}
            {...props}
        />
    );
}
