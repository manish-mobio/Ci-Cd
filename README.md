# User storage

A basic React frontend and Express backend for creating and listing users (`id`, `name`, and `age`).

## Run locally

Start the API in one terminal:

```sh
cd server
npm install
npm run dev
```

Start the frontend in another terminal:

```sh
cd client
npm install
npm run dev
```

Open the Vite URL shown in the frontend terminal. The API listens on `http://localhost:3001` by default. Set `PORT` to change the API port and `VITE_API_URL` in the frontend environment to point to a different API origin.

Users are stored in server memory and are cleared when the backend restarts.
