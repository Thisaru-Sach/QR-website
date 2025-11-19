import crypto from "crypto";

const ENCRYPTION_KEY = crypto.randomBytes(32);
const IV = crypto.randomBytes(16); 

export function encryptData(data) {
  try {
    const stringData = typeof data === "string" ? data : JSON.stringify(data);

    const cipher = crypto.createCipheriv("aes-256-cbc", ENCRYPTION_KEY, IV);
    let encrypted = cipher.update(stringData, "utf8", "hex");
    encrypted += cipher.final("hex");

    return {
      encryptedData: encrypted,
    };
  } catch (err) {
    console.error("Encryption failed:", err);
    return null;
  }
}
