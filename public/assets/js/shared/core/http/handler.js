// ----- Core Imports ----- //
import { displayMessage } from "../../ui/index.js";

export class ResponseHandler {
  /**
   * @param {import("./response.js").HttpResponse} response
   * @returns {boolean} true = continue, false = stop
   */
  static handle(response) {
    if (response.isRedirect()) {
      response.redirectToPage();
      return false;
    }

    if (response.isNetworkError()) {
      displayMessage(
        response.isTimeout()
          ? "The request timed out. Please try again."
          : response.message || "Unable to connect to the server.",
        "error",
      );
      return false;
    }

    if (response.isTooManyRequests()) {
      displayMessage(
        response.message ||
          "Too many requests. Please wait a moment and try again.",
        "warning",
      );
      return false;
    }

    if (response.isBadGateway()) {
      displayMessage(
        "The server received an invalid response from an upstream server.",
        "warning",
      );
      return false;
    }

    if (response.isServiceUnavailable()) {
      displayMessage(
        "The system is currently unavailable. Please try again later.",
        "warning",
      );
      return false;
    }

    if (response.isGatewayTimeout()) {
      displayMessage("The server took too long to respond.", "warning");
      return false;
    }

    if (response.hasServerError()) {
      displayMessage(
        `An unexpected server error occurred and the error is: ${response.message}`,
        "error",
      );
      return false;
    }

    return true;
  }
}
