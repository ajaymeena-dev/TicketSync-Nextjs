import * as dotenv from "dotenv";
dotenv.config();

import { seedEvents } from "./src/lib/actions/seed"; // Then import the action

seedEvents().then((result) => {
  console.log(result);
  process.exit(0);
});
