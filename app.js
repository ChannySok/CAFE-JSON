const jsonServer = require("json-server");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const server = jsonServer.create();
const middlewares = jsonServer.defaults();
const router = jsonServer.router("data.json");

const HOST = process.env.HOST || "localhost";
const PORT = process.env.PORT || 9000;

server.use(middlewares);
server.use(cors());
server.use(router);

server.listen(PORT, () => {
   console.log(`JSON Server is running on http://${HOST}:${PORT}`);
})