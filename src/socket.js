const WebSocket = require("ws");
const P = require("pino");

function makeWASocket(options = {}) {
    const logger = options.logger || P({
        level: "silent"
    });

    let ws;

    return {
        async connect() {
            logger.info("Connecting...");

            ws = new WebSocket(
                "wss://web.whatsapp.com/ws"
            );

            ws.on("open", () => {
                logger.info("WebSocket connected");
            });

            ws.on("message", data => {
                logger.info(
                    `Received ${data.length} bytes`
                );
            });

            ws.on("close", () => {
                logger.warn("Connection closed");
            });
        },

        async close() {
            if (ws) {
                ws.close();
            }
        }
    };
}

module.exports = {
    makeWASocket
};
