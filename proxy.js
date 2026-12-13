import { next, rewrite } from '@vercel/functions';

export default function proxy(request) {
  const accept = (request.headers.get('accept') || '').toLowerCase();
  const url = new URL(request.url);

  if (url.pathname === '/' && accept.includes('text/markdown')) {
    url.pathname = '/api/agent-doc';
    return rewrite(url);
  }

  return next({
    headers: {
      Vary: 'Accept'
    }
  });
}
