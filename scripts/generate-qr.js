const fs = require("fs");
const path = require("path");
const QRCode = require("qrcode");
const { getMemberById } = require("../data/members");

const memberId = process.argv[2] || "MEM001";
const baseUrl = (process.argv[3] || "http://localhost:3000").replace(/\/$/, "");
const outputDir = path.join(__dirname, "..", "qr-codes");

async function main() {
  const member = getMemberById(memberId);

  if (!member) {
    console.error(`Member ${memberId} was not found.`);
    process.exit(1);
  }

  fs.mkdirSync(outputDir, { recursive: true });

  const profileUrl = `${baseUrl}/member/${member.memberId}`;
  const safeName = member.fullName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const outputPath = path.join(outputDir, `${member.memberId}-${safeName}.png`);

  await QRCode.toFile(outputPath, profileUrl, {
    type: "png",
    width: 500,
    margin: 2,
    color: {
      dark: "#0f172a",
      light: "#ffffff"
    }
  });

  console.log(`QR code created for ${member.fullName}`);
  console.log(`Profile URL: ${profileUrl}`);
  console.log(`Saved to: ${outputPath}`);
}

main().catch((error) => {
  console.error("Failed to generate QR code.");
  console.error(error);
  process.exit(1);
});
