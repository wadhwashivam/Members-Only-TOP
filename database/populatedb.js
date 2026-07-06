import { Client } from "pg";
import path from "node:path";

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main(){
    const connectionString = process.argv[2];

    if (!connectionString){
        console.log("Please provide a database connection string as an argument.");
        process.exit(1);
    }

    const schemaPath = path.join(__dirname, "./schema.sql");
    const SQL = readFileSync(schemaPath, "utf8");

    console.log("Seeding database from schema.sql file...");
    

    const isLocalHost = connectionString.includes("localhost");

    const client = new Client( { connectionString, ssl: isLocalHost ? false : {rejectUnauthorized: false}});

    try{
        await client.connect();
        await client.query(SQL);
        console.log("Database Seeded Successfully");
    }catch(error){
        console.log("Error seeding database: ", error);
    }finally{
        await client.end();
    }
}

main();