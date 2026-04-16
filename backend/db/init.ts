const fs = require("fs");
const supabase = require("../config/supabase");

async function runSchema() {
  const sql = fs.readFileSync("./db/schema.sql", "utf-8");

  const { error } = await supabase.rpc("execute_sql", { query: sql });

  if (error) console.error(error);
  else console.log("Schema applied");
}

runSchema();