import dotenv from "dotenv";
import path from "path";


dotenv.config({
  path: path.join(process.cwd(), ".env"),
});

const server_config = {
    port: process.env.port,
    connection_string:process.env.connection_string,
}

export default server_config;