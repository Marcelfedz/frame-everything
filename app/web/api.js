// Thin fetch wrapper. Errors carry the server's message so the UI can show it as is.
async function request(method, url, body, opts = {}) {
  let res;
  try {
    res = await fetch(url, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: opts.signal,
    });
  } catch (e) {
    if (e.name === 'AbortError') throw e;
    const err = new Error('Could not reach the studio. Check that it is still running in your terminal.');
    err.network = true;
    throw err;
  }
  let data = null;
  try { data = await res.json(); } catch { /* not JSON */ }
  if (!res.ok) {
    const err = new Error(data?.error || `The studio answered ${res.status}.`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const api = {
  get: (url, opts) => request('GET', url, null, opts),
  post: (url, body = {}, opts) => request('POST', url, body, opts),
};

export const enc = encodeURIComponent;
export const file = (folder, slug, p) => `/files/${enc(folder)}/${enc(slug)}/${p.split('/').map(enc).join('/')}`;
export const poster = (v) => `/api/poster/${enc(v.folder)}/${enc(v.slug)}`;
export const videoHref = (v, stage) => `#/v/${v.folder}/${v.slug}${stage ? '/' + stage : ''}`;
