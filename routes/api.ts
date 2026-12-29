import { Route } from "Illuminate/Support/Facades/index.ts";
import MeController from "App/Http/Controllers/MeController.ts";

Route.get("/keep-alive", async ({ request }) => {
  return response().json({ message: "Keep alive!" });
})

Route.post("/send-mail", [MeController, "sendMail"]).middleware(["throttle,1,1"]);