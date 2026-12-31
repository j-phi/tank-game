import { randomBytes, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";

const host = "127.0.0.1";
const password = randomBytes(24).toString("base64url");
const credentials = Buffer.from(`admin:${password}`).toString("base64");
const authorization = Buffer.from(credentials);
const locations = new Map([
  ["/", new URL("./index.html", import.meta.url)],
  ["/index.html", new URL("./index.html", import.meta.url)],
  ["/requirements/index.html", new URL("./requirements/index.html", import.meta.url)]
]);
const fragment = new URL("./.admin/playground.html", import.meta.url);

const server = createServer(async (request, response) => {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Referrer-Policy", "no-referrer");
  response.setHeader("X-Frame-Options", "DENY");

  const authority = `${host}:${server.address().port}`;
  if (request.headers.host !== authority) {
    response.writeHead(400).end("Invalid local address.");
    return;
  }
  if (["cross-site", "same-site"].includes(request.headers["sec-fetch-site"])) {
    response.writeHead(403).end("Open the local admin address directly.");
    return;
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  const login = request.headers.authorization?.match(/^Basic ([A-Za-z0-9+/]+=*)$/i)?.[1];
  const presented = Buffer.from(login ?? "");
  if (presented.length !== authorization.length || !timingSafeEqual(presented, authorization)) {
    response.writeHead(401, { "WWW-Authenticate": 'Basic realm="Ricochet Rally Admin", charset="UTF-8"' }).end();
    return;
  }

  const path = request.url.split("?")[0];
  const page = locations.get(path);
  if (!page) {
    response.writeHead(404).end();
    return;
  }
  try {
    let html = await readFile(page, "utf8");
    if (path !== "/requirements/index.html") {
      const playground = await readFile(fragment, "utf8");
      const enabled = "<script>function playgroundAuthorized() { return true; }</script>";
      html = html.replace("</body>", () => `${enabled}\n${playground}\n</body>`);
    }
    const nonce = randomBytes(18).toString("base64");
    html = html.replace(/<script(?=[\s>])/g, `<script nonce="${nonce}"`);
    response.setHeader("Content-Security-Policy", [
      "default-src 'none'", `script-src 'nonce-${nonce}'`, "style-src 'unsafe-inline'",
      "img-src data: blob:", "frame-ancestors 'none'", "base-uri 'none'", "form-action 'none'"
    ].join("; "));
    response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" })
      .end(request.method === "HEAD" ? undefined : html);
  } catch (error) {
    console.error(`Could not load the admin page: ${error.message}`);
    response.writeHead(500).end("Could not load the admin page.");
  }
});

server.listen(0, host, () => {
  console.log(`Ricochet Rally admin: http://${host}:${server.address().port}/`);
  console.log("Username: admin");
  console.log(`Password: ${password}`);
});
