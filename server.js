const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

const USERS_FILE = path.join(__dirname, "users.json");

function readUsers() {
  const raw = fs.readFileSync(USERS_FILE, "utf-8");
  return raw.trim() ? JSON.parse(raw) : [];
}

function writeUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

function getNextId(users) {
  if (users.length === 0) return 1;
  return Math.max(...users.map((u) => u.id)) + 1;
}

function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function getRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;
  const segments = pathname.split("/").filter(Boolean); // e.g. ["user", "3"]

  try {
    if (pathname === "/user" && method === "POST") {
      const body = await getRequestBody(req);
      const users = readUsers();

      const emailExists = users.some((u) => u.email === body.email);
      if (emailExists) {
        return sendJSON(res, 400, { message: "Email already exists." });
      }

      const newUser = {
        id: getNextId(users),
        name: body.name,
        age: body.age,
        email: body.email,
      };

      users.push(newUser);
      writeUsers(users);

      return sendJSON(res, 201, { message: "User added successfully." });
    }

    if (pathname === "/user" && method === "GET") {
      const users = readUsers();
      return sendJSON(res, 200, users);
    }

    if (segments[0] === "user" && segments[1] && method === "GET") {
      const id = Number(segments[1]);
      const users = readUsers();
      const user = users.find((u) => u.id === id);

      if (!user) {
        return sendJSON(res, 404, { message: "User not found." });
      }
      return sendJSON(res, 200, user);
    }

    if (segments[0] === "user" && segments[1] && method === "PATCH") {
      const id = Number(segments[1]);
      const users = readUsers();
      const userIndex = users.findIndex((u) => u.id === id);

      if (userIndex === -1) {
        return sendJSON(res, 404, { message: "User ID not found." });
      }

      const body = await getRequestBody(req);
      const allowedFields = ["name", "age", "email"];
      allowedFields.forEach((field) => {
        if (body[field] !== undefined) {
          users[userIndex][field] = body[field];
        }
      });

      writeUsers(users);

      const updatedField = allowedFields.find((f) => body[f] !== undefined);
      const message = updatedField
        ? `User ${updatedField} updated successfully.`
        : "User updated successfully.";

      return sendJSON(res, 200, { message });
    }

    if (segments[0] === "user" && segments[1] && method === "DELETE") {
      const id = Number(segments[1]);
      const users = readUsers();
      const userIndex = users.findIndex((u) => u.id === id);

      if (userIndex === -1) {
        return sendJSON(res, 404, { message: "User ID not found." });
      }

      users.splice(userIndex, 1);
      writeUsers(users);

      return sendJSON(res, 200, { message: "User deleted successfully." });
    }

    sendJSON(res, 404, { message: "Route not found." });
  } catch (err) {
    console.error(err);
    sendJSON(res, 500, { message: "Internal server error." });
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
