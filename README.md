# RITrade

MSRIT student marketplace project for the IDT lab.

## Projects

- `web/` — profile verification project.
- `market/` — campus marketplace demo with a Node.js server, SQLite storage, and a browser frontend.

## Run the marketplace demo

Requires Node.js 22.13 or newer. No npm packages are needed.

```powershell
cd market
node server.js
```

Open http://localhost:3000. To approve a registered student, run this from `market/` in another terminal:

```powershell
node server.js approve 1MS23CS001
```

To add the sample listings, stop the server after its first run, then run `node seed.js` from `market/` and start the server again. Remove sample listings and users with `node seed.js remove`.
