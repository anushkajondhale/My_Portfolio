import { useInView } from 'react-intersection-observer';
import { useMemo } from 'react';

interface UseOptimizedInViewOptions {
  threshold?: number;
  triggerOnce?: boolean;
  rootMargin?: string;
}

export const useOptimizedInView = (options: UseOptimizedInViewOptions = {}) => {
  const memoizedOptions = useMemo(() => ({
    threshold: options.threshold ?? 0.1,
    triggerOnce: options.triggerOnce ?? true,
    rootMargin: options.rootMargin ?? '0px 0px -10% 0px',
  }), [options.threshold, options.triggerOnce, options.rootMargin]);

  return useInView(memoizedOptions);
};
