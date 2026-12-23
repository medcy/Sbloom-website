import { parseCookieHeader } from './headers';
import { runWithRequest } from './requestContext';

export interface CookieSetOptions {
  name: string;
  value: string;
  path?: string;
  httpOnly?: boolean;
  secure?: boolean;
  sameSite?: 'lax' | 'strict' | 'none';
  maxAge?: number;
}

function serializeCookie(opts: CookieSetOptions): string {
  const parts = [`${opts.name}=${encodeURIComponent(opts.value)}`];
  parts.push(`Path=${opts.path || '/'}`);
  if (opts.maxAge !== undefined) parts.push(`Max-Age=${opts.maxAge}`);
  if (opts.httpOnly) parts.push('HttpOnly');
  if (opts.secure) parts.push('Secure');
  if (opts.sameSite) {
    const s = opts.sameSite.charAt(0).toUpperCase() + opts.sameSite.slice(1);
    parts.push(`SameSite=${s}`);
  }
  return parts.join('; ');
}

export class NextRequest {
  readonly raw: Request;
  readonly nextUrl: URL;
  readonly headers: Headers;
  readonly method: string;
  readonly url: string;
  readonly cookies: {
    get: (name: string) => { name: string; value: string } | undefined;
  };

  constructor(request: Request) {
    this.raw = request;
    this.url = request.url;
    this.nextUrl = new URL(request.url);
    this.headers = request.headers;
    this.method = request.method;
    const cookieMap = parseCookieHeader(request.headers.get('cookie'));
    this.cookies = {
      get: (name: string) => {
        const value = cookieMap.get(name);
        return value !== undefined ? { name, value } : undefined;
      },
    };
  }

  json() {
    return this.raw.json();
  }

  text() {
    return this.raw.text();
  }
}

export class NextResponse extends Response {
  readonly cookies: {
    set: (opts: CookieSetOptions) => void;
  };

  constructor(body?: BodyInit | null, init?: ResponseInit) {
    super(body, init);
    const headers = this.headers;
    this.cookies = {
      set(opts: CookieSetOptions) {
        headers.append('Set-Cookie', serializeCookie(opts));
      },
    };
  }

  static json(data: unknown, init?: ResponseInit): NextResponse {
    const headers = new Headers(init?.headers);
    if (!headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json; charset=utf-8');
    }
    return new NextResponse(JSON.stringify(data), {
      ...init,
      headers,
    });
  }

  static redirect(url: string | URL, status = 302): NextResponse {
    const headers = new Headers();
    headers.set('Location', typeof url === 'string' ? url : url.toString());
    return new NextResponse(null, { status, headers });
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type HandlerFn = (
  request: NextRequest,
  context: { params: Promise<any> }
) => Promise<Response> | Response;

export function createApiHandlers(handlers: {
  GET?: HandlerFn;
  POST?: HandlerFn;
  PUT?: HandlerFn;
  PATCH?: HandlerFn;
  DELETE?: HandlerFn;
}) {
  const invoke = async (
    handler: HandlerFn | undefined,
    request: Request,
    params: Record<string, string | undefined>
  ) => {
    if (!handler) {
      return NextResponse.json({ error: 'Method Not Allowed' }, { status: 405 });
    }
    const cleanParams: Record<string, string> = {};
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined) cleanParams[k] = v;
    }
    return runWithRequest(request, () =>
      handler(new NextRequest(request), { params: Promise.resolve(cleanParams) })
    );
  };

  return {
    loader: ({ request, params }: { request: Request; params: Record<string, string | undefined> }) =>
      invoke(handlers.GET, request, params),
    action: ({ request, params }: { request: Request; params: Record<string, string | undefined> }) => {
      const method = request.method.toUpperCase() as keyof typeof handlers;
      return invoke(handlers[method], request, params);
    },
  };
}
