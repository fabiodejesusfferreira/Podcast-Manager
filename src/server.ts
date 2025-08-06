import * as http from "http";
import { app } from "./app";

// Arquivo principal, responsável por criar o servidor e chamar o controller
const server = http.createServer(app);

// Função para criar o servidor
const portServer = process.env.PORT;
server.listen(portServer, () => {
  console.log(`Servidor iniciado na porta ${portServer}`);
});
