# Members Only Clubhouse

A private, members-only message board application where users can sign up, create posts, and—if they have the secret code—reveal the authors of those posts and gain administrative privileges.

## 🚀 Features

- **Secure Authentication**: Passport.js local strategy with password hashing using `bcryptjs`.
- **Member Levels**:
  - **Standard**: Can create and view messages.
  - **Member**: Can view message authors and timestamps (requires secret passcode).
  - **Admin**: Can delete any message (requires admin secret passcode).
- **Full-Stack Architecture**: Built with Node.js, Express, EJS, and PostgreSQL.
- **Database Management**: Uses `pg` for secure SQL queries with built-in protection against SQL injection.

## 🛠 Tech Stack

- **Backend**: Node.js, Express
- **Database**: PostgreSQL
- **Template Engine**: EJS
- **Auth**: Passport.js
- **Validation**: Express-Validator
- **Styling**: CSS (Custom)

## 📋 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- [PostgreSQL](https://www.postgresql.org/) installed and running
- A local `.env` file to store your database connection string

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/wadhwashivam/Members-Only-TOP.git
   cd Members-Only-TOP
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up the database by running your schema script:

   ```bash
   node database/populatedb.js "postgresql://<your_username>:<your_password>@localhost:5432/members_only"
   ```

4. Start the server:

   ```bash
   npm start
   ```

## 🏗 Project Structure

- `/controllers` - Handles incoming requests and business logic.
- `/database` - Contains SQL queries and pool connection configuration.
- `/views` - EJS templates for the frontend.
- `/routes` - Definitions for application endpoints.

## 📜 License

This project is for educational purposes as part of [The Odin Project](https://www.theodinproject.com/) curriculum.