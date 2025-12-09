'use client';

import { Link as AriaLink, LinkProps as AriaLinkProps } from 'react-aria-components';
import { forwardRef } from 'react';

interface LinkProps extends AriaLinkProps {
  variant?: 'default' | 'primary' | 'secondary';
}

const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  ({ variant = 'default', className = '', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center gap-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2';
    
    const variantStyles = {
      default: 'text-foreground hover:text-primary underline-offset-4 hover:underline',
      primary: 'text-primary hover:opacity-80 underline-offset-4 hover:underline',
      secondary: 'text-secondary hover:text-foreground',
    };

    return (
      <AriaLink
        ref={ref}
        className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        {...props}
      >
        {children}
      </AriaLink>
    );
  }
);

Link.displayName = 'Link';

export { Link };
export type { LinkProps };

