import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;
const isLocalHost = connectionString.includes("localhost");

const pool = new Pool( {
    connectionString,
    ssl: isLocalHost ? false : {rejectUnauthorized : false}
});

// Write queries here:

async function getUsersByUsername(username){
    const { rows } = await pool.query("SELECT * FROM users WHERE username = $1", [username]);
    return rows[0];
};

async function getUserById(id){
    const { rows } = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
    return rows[0];
};

// query for sign up posting

async function signUpUser(firstName, lastName, username, password){
    await pool.query("INSERT INTO users (first_name, last_name, username, password) VALUES ($1, $2, $3, $4)", [firstName, lastName, username, password]);
};

async function updateMembership(id){
    await pool.query("UPDATE users SET membership_status = TRUE WHERE id = $1", [id]);
}

async function createMessage(title, message, userId){
    await pool.query("INSERT INTO messages (title, message, user_id) VALUES ($1, $2, $3)", [title, message, userId]);
}

async function fetchAllMessages(){
    const { rows } = await pool.query(`
        SELECT messages.id, messages.title, messages.message, messages.timestamp, users.first_name, users.last_name
        FROM messages
        JOIN users ON users.id = messages.user_id
    `);
    return rows;
}

async function updateAdminStatus(id){
    await pool.query("UPDATE users SET is_admin = TRUE WHERE id = $1", [id]);
}

async function deleteMessageById(messageId){
    await pool.query("DELETE FROM messages WHERE id = $1", [messageId]);
}

export { signUpUser, getUserById, getUsersByUsername, updateMembership, createMessage, fetchAllMessages, updateAdminStatus, deleteMessageById };