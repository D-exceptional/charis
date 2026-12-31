// ----- Core Imports ----- //
import { ApiClient } from "./client.js";
import { ResponseHandler } from "./handler.js";
import { urlConfig } from "../../config/index.js";

export const api = new ApiClient({
  baseUrl: urlConfig.api,
  timeout: 60000,
  onResponse: (response) => ResponseHandler.handle(response),
});
