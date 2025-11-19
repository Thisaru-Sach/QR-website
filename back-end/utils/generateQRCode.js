import qr from "qr-image";
import sharp from 'sharp';

export const generateQRCode = async (data) => {
  try {
    const qrText = typeof data === "string" ? data : JSON.stringify(data);
    const pngBuffer = qr.imageSync(qrText, { type: "png" });

    const jpegBuffer = await sharp(pngBuffer).jpeg().toBuffer();

    return jpegBuffer;
    //return pngBuffer;
  } catch (error) {
    console.log("error");
    console.error("QR generation error:", error); 
    return null;
  }
};