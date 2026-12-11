import { defineMiddleware } from 'astro:middleware';

const EXPRESSIVE_CODE_STYLE_RE =
  /(<div class="expressive-code">)(<link rel="stylesheet" href="[^"]*\/ec\.[^"]+\.css"\s*\/?>|<style>@layer starlight\.components\{[\s\S]*?<\/style>)/;

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('text/html')) {
    return response;
  }

  const html = await response.text();
  const headCloseIndex = html.indexOf('</head>');
  const match = EXPRESSIVE_CODE_STYLE_RE.exec(html);

  if (headCloseIndex === -1 || !match || match.index < headCloseIndex) {
    return new Response(html, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    });
  }

  const [fullMatch, wrapperOpen, styleTag] = match;
  const withoutBodyStyle = html.replace(fullMatch, () => wrapperOpen);
  const hoistedHtml = withoutBodyStyle.replace(
    '</head>',
    () => `${styleTag}</head>`,
  );

  const headers = new Headers(response.headers);
  headers.delete('content-length');

  return new Response(hoistedHtml, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});
