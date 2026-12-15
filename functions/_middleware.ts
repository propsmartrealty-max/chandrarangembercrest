const STATIC_EXT_RE = /\.(?:js|css|mjs|webp|png|jpe?g|svg|gif|ico|woff2?|ttf|eot|xml|json|txt|webmanifest|pdf|map)$/i;

export const onRequest = async (context: {
  request: Request;
  next: () => Promise<Response>;
}) => {
  const url = new URL(context.request.url);

  if (url.pathname.startsWith('/api/') || STATIC_EXT_RE.test(url.pathname)) {
    return context.next();
  }

  const response = await context.next();
  const contentType = response.headers.get('content-type') || '';

  if (!contentType.includes('text/html')) {
    return response;
  }

  const headers = new Headers(response.headers);
  headers.set(
    'Link',
    [
      '<https://chandrarangembercrest.in/feed.xml>; rel="alternate"; type="application/rss+xml"; title="RSS Feed"',
      '<https://chandrarangembercrest.in/feed.json>; rel="alternate"; type="application/feed+json"; title="JSON Feed"',
      '<https://chandrarangembercrest.in/llms.txt>; rel="alternate"; type="text/markdown"; title="LLMs Knowledge Summary"',
      '<https://chandrarangembercrest.in/llms-full.txt>; rel="alternate"; type="text/markdown"; title="LLMs Full Knowledge Base"',
      '<https://chandrarangembercrest.in/sitemap-index.xml>; rel="sitemap"; type="application/xml"',
    ].join(', ')
  );
  headers.set('X-Robots-Tag', 'index, follow, max-image-preview:large, max-snippet:-1');
  headers.set('Vary', 'User-Agent, Accept-Encoding');

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
};
