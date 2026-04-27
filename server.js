const WebSocket = require("ws");

// cria servidor na porta 8080
const wss = new WebSocket.Server({ port: 8080 });

wss.on("connection", (ws) => {
  console.log("Cliente conectado");
  console.log("Clientes conectados:", wss.clients.size);

  ws.on("message", (message) => {
    try {
      // mostra o JSON recebido
      console.log("Recebido:", message.toString());

      // converte JSON para objeto
      const dados = JSON.parse(message.toString());

      // formata a mensagem
      const mensagemFormatada = `${dados.nome}: ${dados.texto}`;

      // mostra no console já formatado
      console.log("Formatado:", mensagemFormatada);

      // envia SOMENTE a mensagem formatada
      wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(mensagemFormatada);
        }
      });
    } catch (erro) {
      console.log("Erro ao processar mensagem:", erro);
    }
  });

  ws.on("close", () => {
    console.log("Cliente desconectado");
  });
});

console.log("Servidor rodando em ws://localhost:8080");
