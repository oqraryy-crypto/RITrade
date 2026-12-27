# RITrade

MSRIT student marketplace project for the IDT lab.

## Projects

- `web/` — profile verification project.
- `market/` — campus marketplace demo with a Node.js server, SQLite storage, and a browser frontend.

## Run the marketplace demo

Requires Node.js 22.13 or newer. No npm packages are needed.

```sh
cd market
node server.js
```

Open http://localhost:3000. Register with a unique name and a password of at least 8 characters; the new account can list items right away.

To add the sample listings, stop the server after its first run, then run `node seed.js` from `market/` and start the server again. Remove sample listings and users with `node seed.js remove`.

This demo uses its own local SQLite database and does not connect to the Supabase account system in `web/`. Name and password sign-in is for this demo only: it does not verify MSRIT student status or provide password recovery.
