// Zero-dependency build & obfuscation script: outputs deployable bundle to ./dist
// Run: node build.js
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = __dirname;
const DIST = path.join(ROOT, "dist");
const JS_FILES = ["config.js", "script.js", "frames.js", "theme-auto.js", "oneko.js"];

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,>~])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}

function minifyHtml(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/>\s+</g, "><")
    .replace(/\s{2,}/g, " ")
    .trim();
}

// XOR + Base64 chunk encoder so source code and strings are not plaintext in app.min.js
function obfuscateJsBundle(source) {
  const utf8 = Buffer.from(source, "utf8");
  const key = crypto.randomBytes(16);
  const encoded = Buffer.alloc(utf8.length);
  for (let i = 0; i < utf8.length; i++) {
    encoded[i] = utf8[i] ^ key[i % key.length] ^ ((i * 31) & 0xff);
  }

  const b64 = encoded.toString("base64");
  const chunkSize = 96;
  const chunks = [];
  for (let i = 0; i < b64.length; i += chunkSize) {
    chunks.push(b64.slice(i, i + chunkSize));
  }

  // Obfuscate key bytes as small arithmetic expressions
  const salt = crypto.randomInt(17, 97);
  const keyExpr = Array.from(key)
    .map((b) => b ^ salt)
    .join(",");

  // Compact runtime decoder with mangled identifiers (no readable strings)
  return (
    `!function(){` +
    `var _0x1a=${JSON.stringify(chunks)},` +
    `_0x2b=[${keyExpr}],` +
    `_0x3c=${salt},` +
    `_0x4d=atob(_0x1a.join("")),` +
    `_0x5e=new Uint8Array(_0x4d.length);` +
    `for(var _0x6f=0;_0x6f<_0x4d.length;_0x6f++){` +
    `_0x5e[_0x6f]=_0x4d.charCodeAt(_0x6f)^(_0x2b[_0x6f%_0x2b.length]^_0x3c)^((_0x6f*31)&255);` +
    `}` +
    `var _0x70=new TextDecoder().decode(_0x5e);` +
    `(0,Function)(_0x70)();` +
    `}();`
  );
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function build() {
  try {
    fs.rmSync(DIST, { recursive: true, force: true });
  } catch (err) {
    if (err.code !== "EPERM" && err.code !== "EBUSY") throw err;
  }
  fs.mkdirSync(DIST, { recursive: true });

  // 1. Minify CSS
  const rawCss = fs.readFileSync(path.join(ROOT, "style.css"), "utf8");
  const minCss = minifyCss(rawCss);
  fs.writeFileSync(path.join(DIST, "app.min.css"), minCss, "utf8");

  // 2. Bundle & Obfuscate JS (validate syntax before encoding)
  const bundleJs = JS_FILES.map((file) => {
    const code = fs.readFileSync(path.join(ROOT, file), "utf8");
    return `${code}\n;`;
  }).join("\n");
  new Function(bundleJs);

  const obfJs = obfuscateJsBundle(bundleJs);
  fs.writeFileSync(path.join(DIST, "app.min.js"), obfJs, "utf8");

  // 3. Rewrite & Minify HTML
  let html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  html = html.replace(
    /<link\s+rel="stylesheet"\s+href="style\.css"\s*\/?>/i,
    '<link rel="stylesheet" href="app.min.css" />'
  );
  html = html.replace(
    /<script\s+src="config\.js"><\/script>[\s\S]*?<script\s+src="oneko\.js"><\/script>/i,
    '<script src="app.min.js" defer></script>'
  );
  fs.writeFileSync(path.join(DIST, "index.html"), minifyHtml(html), "utf8");

  // 4. Copy assets
  copyDir(path.join(ROOT, "assets"), path.join(DIST, "assets"));

  // Self-check: verify output integrity and that plaintext identifiers are hidden
  if (obfJs.includes("PROFILE_CONFIG") || obfJs.includes("lanyard.rest")) {
    throw new Error("Self-check failed: plaintext leaked into app.min.js");
  }
  new Function(obfJs); // Syntax validation

  console.log("Build OK -> dist/");
  console.log(`  index.html : ${fs.statSync(path.join(DIST, "index.html")).size} B`);
  console.log(`  app.min.css: ${fs.statSync(path.join(DIST, "app.min.css")).size} B`);
  console.log(`  app.min.js : ${fs.statSync(path.join(DIST, "app.min.js")).size} B`);
}

build();
