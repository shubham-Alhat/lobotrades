import WebSocket from "ws";
const COINS = [
  "BTC",
  "ETH",
  "SOL",
  "DOGE",
  "XRP",
  "PEPE",
  "SHIB",
  "AAVE",
  "FLOKI",
  "BONK",
];

const streams = COINS.map((c) => `${c.toLowerCase()}usdt@bookTicker`).join("/");

const latest = new Map<
  string,
  { buy: string; sell: string; price: string; ts: number }
>();

setInterval(() => {
  console.table(Object.fromEntries(latest));
}, 1000);

const connectToBinance = () => {
  const ws = new WebSocket(
    `wss://data-stream.binance.vision/stream?streams=${streams}`,
  );

  ws.onopen = (e) => {
    console.log("ON OPEN : ", e.type);
  };

  ws.onmessage = (raw) => {
    const { data } = JSON.parse(raw.data.toString());
    const mid = (Number(data.b) + Number(data.a)) / 2;

    latest.set(data.s, {
      buy: data.a, // best ask
      sell: data.b, // best bid
      price: mid.toFixed(10),
      ts: Date.now(),
    });
  };

  ws.onerror = (e) => {
    console.log("ON ERROR MESSAGE : ", e.message);
  };

  ws.onclose = (e) => {
    console.log("ON CLOSE REASON : ", e.reason);
    console.log("ON CLOSE TYPE : ", e.type);
    console.log("ON CLOSE CODE : ", e.code);
  };

  process.once("SIGINT", () => {
    console.log("Ctrl+C pressed, closing...");
    ws.close(1000);
  });
};

connectToBinance();
