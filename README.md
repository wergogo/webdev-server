# webdev-server

Node.js, Express, and MongoDB API for **Kambaz** (CS 5610 Web Development, Fall 2026).
The website that uses it is https://github.com/wergogo/webdev-client.

## Run locally

1. Start MongoDB (the local Windows service or an Atlas cluster).
2. Create a `.env` file (see `.env.example`):

   ```
   SERVER_ENV=development
   CLIENT_URL=http://localhost:3000
   SERVER_URL=http://localhost:4000
   SESSION_SECRET=any local phrase
   DATABASE_CONNECTION_STRING=mongodb://127.0.0.1:27017/kambaz
   ```

3. Install and start:

   ```bash
   npm install
   npm run dev
   ```

The server listens on http://localhost:4000. Sample data is in `Kambaz/Database/`: import each JSON file into the
`kambaz` database as a collection with the same name. `quizzes.json`  adds one sample quiz.

