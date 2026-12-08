import { drizzle } from "drizzle-orm/node-postgres";

// Objet de config (et non une string) : le pool pg ne se connecte qu'à la
// première requête, donc le build passe même sans DATABASE_URL.
export const db = drizzle({
  connection: { connectionString: process.env.DATABASE_URL },
});
