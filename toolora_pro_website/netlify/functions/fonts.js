exports.handler = async (event) => {
  const key = process.env.GOOGLE_FONTS_API_KEY;
  if (!key) return { statusCode: 503, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify({ message: 'Font catalogue is not configured yet. Add GOOGLE_FONTS_API_KEY in Netlify environment variables.' }) };
  const allowed = new Set(['alpha', 'date', 'popularity', 'style', 'trending']);
  const requested = (event.queryStringParameters || {}).sort || 'popularity';
  const sort = allowed.has(requested) ? requested : 'popularity';
  const url = `https://www.googleapis.com/webfonts/v1/webfonts?key=${encodeURIComponent(key)}&sort=${sort}&capability=WOFF2`;
  try {
    const response = await fetch(url);
    const body = await response.text();
    return { statusCode: response.status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3600, s-maxage=86400', 'Access-Control-Allow-Origin': '*' }, body };
  } catch (error) {
    return { statusCode: 502, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify({ message: 'Could not reach the font catalogue provider.' }) };
  }
};
