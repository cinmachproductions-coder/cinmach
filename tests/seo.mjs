// Run after npm run build. Only reads the generated HTML and redirect manifest.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";

const read = file => readFileSync(".next/server/app/" + file, "utf8");
const urls = Array.from(read("sitemap.xml.body").matchAll(/<loc>(.*?)<\/loc>/g), m => new URL(m[1]));
const video = urls.some(url => url.pathname === "/services/video-production-bahrain");
const titles = new Set();
const descriptions = new Set();

test("sitemap pages have distinct metadata, valid headings and structured data", () => {
  assert.ok(urls.length >= 15);
  for (const url of urls) {
    const path = url.pathname;
    const html = read((path.slice(1) || "index") + ".html");
    const head = html.split("</head>")[0];
    assert.ok(head.includes(`rel="canonical" href="${url.href}"`) ||
      (path === "/" && head.includes(`rel="canonical" href="${url.origin}"`)), path);
    assert.doesNotMatch(head, /noindex/);
    assert.doesNotMatch(head, /user-scalable=no|maximum-scale=1\b/, path);
    assert.match(head, /property="og:image"/);
    titles.add(head.match(/<title>(.+?)<\/title>/)[1]);
    descriptions.add(head.match(/name="description" content="([^"]+)"/)[1]);
    const levels = Array.from(html.matchAll(/<h([1-6])\b/g), m => Number(m[1]));
    assert.equal(levels.filter(n => n === 1).length, 1, path);
    levels.forEach((n, i) => assert.ok(n <= (levels[i - 1] || 0) + 1, path));
    const data = Array.from(html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g), m => JSON.parse(m[1]));
    assert.equal(data.flatMap(d => d["@graph"] || [d]).filter(d => d["@type"] === "ProfessionalService").length, 1);
    if (path.startsWith("/work/")) {
      assert.match(html, /<dialog/);
      assert.doesNotMatch(html, /<dialog[^>]*>[^<]*<img/);
    }
    if (path.startsWith("/services/")) {
      assert.match(html, /href="\/contact\?service=/);
      assert.match(html, /proof-frame|<video/);
    }
  }
  assert.equal(titles.size, urls.length);
  assert.equal(descriptions.size, urls.length);
});

test("legacy redirects point directly to available pages", () => {
  const { redirects } = JSON.parse(readFileSync(".next/routes-manifest.json", "utf8"));
  for (const path of ["/estimate", "/video-production", "/video-production-company-bahrain"]) {
    const rule = redirects.find(r => r.source === path);
    assert.equal(rule.destination, path === "/estimate" ? "/contact" : video ? "/services/video-production-bahrain" : "/services");
    assert.equal(rule.statusCode, 308);
  }
});

test("the homepage prioritises the film poster and leaves the video on demand", () => {
  const html = read("index.html");
  const poster = html.match(/<video[^>]*poster="([^"]+)"/)?.[1];
  assert.ok(poster && poster.startsWith("/video/"));
  const links = html.split("</head>")[0].match(/<link [^>]+>/g) ?? [];
  assert.ok(links.some(link => link.includes('rel="preload"') && link.includes('as="image"') &&
    link.includes(`href="${poster}"`) && /fetchpriority="high"/i.test(link)));
  assert.match(html, /<video[^>]*preload="none"/);
  assert.ok(readFileSync("public" + poster).length < 50000);
});
