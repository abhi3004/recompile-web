import { connection } from "next/server";
import Home from "./home";
import { shufflePuzzles } from "./puzzles";

export default async function Page() {
  // Deal one set per request so the server and browser render the same headline.
  await connection();
  return <Home initialOrder={shufflePuzzles()} />;
}
