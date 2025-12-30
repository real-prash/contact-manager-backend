# Contact Manager API

A backend REST API built with Node.js, Express, and MongoDB. It handles user authentication and contact management with protected routes.

## Features
- **User Authentication:** Register, Login, and Current User info using JWT and bcrypt.
- **Contact Management:** CRUD operations for contacts (Create, Read, Update, Delete).
- **Security:** Protected routes ensuring users can only manage their own contacts.
- **Error Handling:** Custom middleware for centralized error management.

## Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Auth:** JSON Web Tokens (JWT)

## Setup
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Create a `.env` file with `PORT`, `CONNECTION_STRING`, and `ACCESS_TOKEN_SECRET`.
4. Run `npm run dev` to start the server.