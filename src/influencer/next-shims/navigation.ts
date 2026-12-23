import { useMemo } from 'react';
import {
  useNavigate,
  useSearchParams as useRRSearchParams,
  useParams as useRRParams,
  useLocation,
  redirect as rrRedirect,
} from 'react-router';

function normalizePath(url: string): string {
  return url === '/' ? '/influencer' : url;
}

export function useRouter() {
  const navigate = useNavigate();
  return useMemo(
    () => ({
      push: (url: string) => navigate(normalizePath(url)),
      replace: (url: string) => navigate(normalizePath(url), { replace: true }),
      back: () => navigate(-1),
      refresh: () => navigate(0),
      prefetch: () => {},
    }),
    [navigate]
  );
}

export function useSearchParams() {
  const [searchParams] = useRRSearchParams();
  return searchParams;
}

export function useParams<T extends Record<string, string | undefined> = Record<string, string | undefined>>() {
  return useRRParams() as T;
}

export function usePathname() {
  return useLocation().pathname;
}

export function redirect(url: string): never {
  throw rrRedirect(normalizePath(url));
}
