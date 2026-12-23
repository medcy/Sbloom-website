import React from 'react';
import { Link as RouterLink, type LinkProps as RouterLinkProps } from 'react-router';

export interface NextLinkProps extends Omit<RouterLinkProps, 'to'> {
  href: string | { pathname?: string; query?: Record<string, string> };
  prefetch?: boolean;
}

function normalizeHref(href: NextLinkProps['href']): string {
  if (typeof href === 'string') {
    return href === '/' ? '/influencer' : href;
  }
  const pathname = href.pathname === '/' ? '/influencer' : href.pathname || '/influencer';
  if (href.query) {
    const qs = new URLSearchParams(href.query).toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }
  return pathname;
}

const Link: React.FC<NextLinkProps> = ({ href, prefetch: _prefetch, ...rest }) => {
  const to = normalizeHref(href);
  if (to.startsWith('http://') || to.startsWith('https://') || to.startsWith('mailto:') || to.startsWith('tel:')) {
    return <a href={to} {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)} />;
  }
  return <RouterLink to={to} {...rest} />;
};

export default Link;
