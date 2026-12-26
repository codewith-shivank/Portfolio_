import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const root = process.cwd();

test("lib/projects.ts exports valid unique project slugs and URLs", () => {
  const source = fs.readFileSync(path.join(root, "lib/projects.ts"), "utf8");
  const slugs = [...source.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
  const hrefs = [...source.matchAll(/href:\s*"([^"]+)"/g)].map((m) => m[1]);

  assert.ok(slugs.length > 0, "Expected at least one project slug");
  assert.equal(new Set(slugs).size, slugs.length, "Project slugs must be unique");
  assert.equal(hrefs.length, slugs.length, "Every project must have a GitHub href");
  for (const href of hrefs) {
    assert.match(href, /^https:\/\/github\.com\//, `Unexpected href: ${href}`);
  }
});

test("PortfolioShell uses Next.js Link for case-study navigation", () => {
  const source = fs.readFileSync(
    path.join(root, "components/PortfolioShell.tsx"),
    "utf8",
  );
  assert.match(source, /import Link from "next\/link"/);
  assert.match(source, /<Link[\s\S]*href=\{`\/work\/\$\{project\.slug\}`\}/);
});

test("app/layout.tsx loads DM_Mono via next/font/google and includes Person JSON-LD", () => {
  const source = fs.readFileSync(path.join(root, "app/layout.tsx"), "utf8");
  assert.match(source, /from "next\/font\/google"/);
  assert.match(source, /DM_Mono/);
  assert.match(source, /application\/ld\+json/);
  assert.match(source, /"@type":\s*"Person"/);
});

test("SEO routes exist (sitemap.ts, robots.ts, not-found.tsx)", () => {
  assert.ok(fs.existsSync(path.join(root, "app/sitemap.ts")));
  assert.ok(fs.existsSync(path.join(root, "app/robots.ts")));
  assert.ok(fs.existsSync(path.join(root, "app/not-found.tsx")));
});

test("hero particle canvas exposes interactive pause and next snippet controls", () => {
  const source = fs.readFileSync(
    path.join(root, "components/hero/particle.tsx"),
    "utf8",
  );
  assert.match(source, /Pause code snippet cycling/);
  assert.match(source, /Next code snippet/);
});

test("unused 3D dependencies are removed from package.json", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  for (const dep of ["three", "@react-three/fiber", "@react-three/drei"]) {
    assert.equal(pkg.dependencies?.[dep], undefined, `${dep} should be removed`);
  }
});
