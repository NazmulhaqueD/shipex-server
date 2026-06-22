import app from "./app";
import config from "./config";
import { initDb } from "./db";

const main = () => {
  // init db
  initDb();

  // listener
  app.listen(config.port, () => {
    console.log(`server is running on port: ${config.port}`);
  });
};

main();
