# Login-Signup Backend

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set your MongoDB URI in `.env` (default is local MongoDB).
3. Start the server:
   ```bash
   npm start
   ```

## API

### POST /signup
- Body: `{ name, email, password }`
- Response: Success or error message
