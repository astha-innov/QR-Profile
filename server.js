const http = require("http");
const fs = require("fs");
const path = require("path");
const { getAllMembers, getMemberById } = require("./data/members");

const PORT = process.env.PORT || 3000;
const publicDir = path.join(__dirname, "public");

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png"
};

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(payload, null, 2));
}

function sendFile(response, filePath) {
  try {
    const fileBuffer = fs.readFileSync(filePath);
    const extension = path.extname(filePath).toLowerCase();
    const contentType = contentTypes[extension] || "application/octet-stream";

    response.writeHead(200, { "Content-Type": contentType });
    response.end(fileBuffer);
  } catch (error) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
}

const server = http.createServer((request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const pathname = url.pathname;

  if (pathname === "/api/members") {
    sendJson(response, 200, getAllMembers());
    return;
  }

  if (pathname.startsWith("/api/members/")) {
    const memberId = decodeURIComponent(pathname.replace("/api/members/", ""));
    const member = getMemberById(memberId);

    if (!member) {
      sendJson(response, 404, { message: "Member not found" });
      return;
    }

    sendJson(response, 200, member);
    return;
  }

  if (pathname === "/") {
    sendFile(response, path.join(publicDir, "index.html"));
    return;
  }

  if (pathname.startsWith("/member/")) {
    sendFile(response, path.join(publicDir, "member.html"));
    return;
  }

  const requestedPath = path.normalize(path.join(publicDir, pathname));
  if (!requestedPath.startsWith(publicDir)) {
    response.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Forbidden");
    return;
  }

  sendFile(response, requestedPath);
});

server.listen(PORT, () => {
  console.log(`Local member app is running at http://localhost:${PORT}`);
});
