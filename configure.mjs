import { readFile, writeFile } from 'node:fs/promises';

const url = new URL(process.argv[2] || 'http://localhost:3000/mcp');
if (
  url.username ||
  url.password ||
  url.hash ||
  url.search ||
  url.pathname !== '/mcp' ||
  !(
    url.protocol === 'https:' ||
    (url.protocol === 'http:' &&
      ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname))
  )
) {
  throw new Error(
    'Pass an HTTPS /mcp endpoint (HTTP only for loopback); no credentials, query or fragment.'
  );
}
for (const file of ['post-fast/.mcp.json', 'post-fast/mcp.json']) {
  const path = new URL(file, import.meta.url);
  const config = JSON.parse(await readFile(path, 'utf8'));
  config.mcpServers.postfast.url = url.href;
  await writeFile(path, `${JSON.stringify(config, null, 2)}\n`);
}
console.log(`Postfast endpoint configured: ${url.origin}/mcp`);
