// This check only talks to the local preview, including through an SSH tunnel.
import assert from "node:assert/strict";
const port = Number(process.env.PORT || 3100);
assert(Number.isInteger(port) && port > 0 && port <= 65535);
const origin = "http://127.0.0.1:" + port;
async function read(path, status = 200) {
  const response = await fetch(origin + path, {
    redirect: "manual",
    signal: AbortSignal.timeout(10000),
  });
  assert.equal(response.status, status, path + " HTTP " + response.status);
  return response;
}
assert.equal((await read("/", 307)).headers.get("location"), "/en/");
for (const language of ["en", "fa", "ar", "fr"]) {
  for (const suffix of ["", "mashhad-tours/"]) {
    const path = "/" + language + "/" + suffix;
    const response = await read(path);
    const html = await response.text();
    assert.match(response.headers.get("x-robots-tag") || "", /noindex/);
    assert.equal(response.headers.get("x-frame-options"), "DENY");
    assert.match(
      response.headers.get("content-security-policy") || "",
      /default-src 'self'/,
    );
    assert.ok(html.includes('lang="' + language + '"'));
    assert.ok(
      html.includes(
        'dir="' + (["fa", "ar"].includes(language) ? "rtl" : "ltr") + '"',
      ),
    );
    assert.ok(
      html.includes(
        '<link rel="canonical" href="https://parsairantours.ir' + path + '"',
      ),
    );
    assert.equal(html.match(/<h1[ >]/g)?.length, 1);
    assert.equal(html.match(/<link rel="alternate" hrefLang=/gi)?.length, 4);
    console.log("OK", path);
  }
}
await read("/zz/", 404);
assert.match(await (await read("/robots.txt")).text(), /Disallow: \//);
assert.doesNotMatch(await (await read("/sitemap.xml")).text(), /<loc>/);
for (const path of [
  "/images/parsa.png",
  "/motif.svg",
  "/_next/image/?url=%2Fimages%2Fshrine.webp&w=640&q=75",
]) {
  const image = await read(path);
  assert.match(image.headers.get("content-type") || "", /^image\//);
  assert((await image.arrayBuffer()).byteLength > 0);
}
console.log(
  "OK preview routing, metadata, headers, assets and image processing",
);
