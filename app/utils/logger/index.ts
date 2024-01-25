import pino from "pino";

const token = process.env.LOGTAIL_TOKEN;

const transport = pino.transport({
  target: "@logtail/pino",
  options: { sourceToken: token },
});

let logger;

if (process.env.NODE_ENV !== "development") {
  logger = pino(transport);
} else {
  logger = pino();
}

export default logger;
