// export-brave-tabs.ts
// Rode com: bun run export-brave-tabs.ts > dafont-list.txt
// Requer Brave aberto com: --remote-debugging-port=9222

const resp = await fetch("http://localhost:9222/json/list");
if (!resp.ok) {
  console.error("Falha ao conectar no CDP do Brave (porta 9222).");
  process.exit(1);
}

const targets = (await resp.json()) as Array<{ type?: string; url?: string }>;
const urls = targets
  .filter((t) => t.type === "page" && typeof t.url === "string")
  .map((t) => t.url!)
  .filter((u) => u.startsWith("http"));

const uniqueUrls = [...new Set(urls)];
console.log(uniqueUrls.join("\n"));