# QR Member Profile App

A simple member profile web app built for personalized QR codes on ID cards.

Each member gets a unique QR code. When the QR is scanned, it opens that member's profile page and shows their details along with a verification blue tick for active members.

## Current Features

- Direct member profile route at `/member/:memberId`
- Active/inactive member status
- Verified active member blue tick
- QR generation script for member profile links
- Local development server
- Vercel-ready routing and API structure

## Project Structure

```text
api/
  members/
data/
public/
qr-codes/
scripts/
server.js
vercel.json
```

## Run Locally

Install dependencies:

```bash
npm install
```

Start the local server:

```bash
node server.js
```

Open:

```text
http://localhost:3000
```

## Generate a QR Code

Generate a QR for the first member:

```bash
node scripts/generate-qr.js MEM001 http://localhost:3000
```

For a deployed Vercel site:

```bash
node scripts/generate-qr.js MEM001 https://your-project.vercel.app
```

The QR image is saved in the `qr-codes/` folder.

## Deployment

This project is structured so it can be deployed on Vercel.

- Static files are served from `public/`
- Member data is returned through `api/`
- `vercel.json` rewrites `/member/:memberId` to the member profile page

## Next Improvements

- Add an admin panel for member management
- Store members in a database
- Use non-guessable profile tokens instead of simple member IDs
- Upload member photos
- Add downloadable ID card layouts

## License

MIT
