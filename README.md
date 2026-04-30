# QR Profile Members

A QR-based member profile system built as a college project for KIIT Nexus.

The project links personalized QR codes to individual hosted member profiles. Each QR code opens the corresponding member’s page, where their identity, role, domain, contact details, social links, and verification state are displayed.

## Project Overview

This system was designed for ID-card use cases where each member receives a unique QR code. When scanned, the QR opens only that member’s profile rather than a general directory.

## Core Functionality

- Generates unique QR codes for each member
- Opens the correct hosted profile route for each QR
- Displays member-specific photo and profile information
- Shows a verified active-member indicator
- Supports GitHub, LinkedIn, and Instagram links

## Project Structure

```text
api/
  members/
data/
public/
  photos/
qr-codes/
scripts/
server.js
vercel.json
```

## Main Parts

- [data/members.js](/C:/QR_Project/data/members.js)
  Holds the member records used throughout the project.

- [public/photos](/C:/QR_Project/public/photos)
  Stores the member images displayed on profile pages.

- [public/member.js](/C:/QR_Project/public/member.js)
  Renders the member profile dynamically in the browser.

- [public/styles.css](/C:/QR_Project/public/styles.css)
  Contains the visual styling for the Nexus-inspired profile design.

- [scripts/generate-qr.js](/C:/QR_Project/scripts/generate-qr.js)
  Generates QR image files for member profile URLs.

## Member Data Model

Each member profile can include:

- `memberId`
- `fullName`
- `role`
- `domain`
- `email`
- `status`
- `isVerified`
- `imageUrl`
- `github`
- `linkedin`
- `instagram`

The interface only shows fields that contain values, so incomplete records remain usable.


## License

MIT
