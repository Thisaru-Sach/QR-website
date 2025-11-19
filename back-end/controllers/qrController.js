import Attendee from "../models/Attendee.js";
import { generateQRCode } from "../utils/generateQRCode.js";
import { encryptData } from "../utils/codeEncryption.js";
import { sendQRCodeEmail } from "../utils/sendEmail.js";

export const createQR = async (req, res) => {
  const { name, indexNo, email } = req.body;

  const data = { name, indexNo, email };
  const encryptedQR = encryptData(data);

  const qr_image = await generateQRCode(encryptedQR.encryptedData);
  if (qr_image) {
    const emailSent = await sendQRCodeEmail({
      to: email,
      indexNo,
      qrBuffer: qr_image,
    });
    if (!emailSent) {
      return res.status(500).send("QR generated but email failed");
    }

    const attendee = new Attendee({
      name,
      indexNo,
      email,
      encryptedQR: encryptedQR.encryptedData,
    });
    //await attendee.save();

    res.setHeader("Content-Type", "image/jpeg");
    res.send(qr_image);
  } else {
    res.status(500).send("QR code generation failed");
  }
};

export const createQRList = async (req, res) => {
  try {
    const { attendees } = req.body;

    if (!Array.isArray(attendees) || attendees.length === 0) {
      return res.status(400).json({ error: "No attendee data provided" });
    }

    console.log("Received attendee data:");
    attendees.forEach((row, index) => {
      console.log(`Row ${index + 1}:`, row);
    });

    const qrEntries = await Promise.all(
      attendees.map(async (row) => {
        const encrypted = encryptData(row);
        const qrCodeBuffer = await generateQRCode(encrypted.encryptedData);

        //creating a entry and saving to database
        const attendee = new Attendee({
          name: row.name,
          indexNo: row.indexNo,
          email: row.email,
          encryptedQR: encrypted.encryptedData,
        });

        //await attendee.save();

        let emailStatus = "sent";
        let errorMessage = "";

        try {
          const emailSent = await sendQRCodeEmail({
            to: row.email,
            indexNo: row.indexNo,
            qrBuffer: qrCodeBuffer,
          });

          if (!emailSent) {
            emailStatus = "failed";
            errorMessage = "Email dispatch failed without specific error";
          }
        } catch (err) {
          emailStatus = "failed";
          errorMessage =
            err.message || "Unknown error occurred during email dispatch";
        }

        return {
          name: row.name,
          indexNo: row.indexNo,
          email: row.email,
          emailStatus,
          errorMessage,
        };
      })
    );

    res.json({
      message: "QR list processed",
      data: qrEntries,
    });
  } catch (err) {
    console.error("Error processing file:", err);
    res.status(500).json({ error: "Failed to process and save QR list" });
  }
};

export const markAttendance = async (req, res) => {
  const { encryptedQR } = req.body;

  if (!encryptedQR) {
    return res.status(400).json({ message: "No encrypted QR code provided" });
  }

  try {
    const attendee = await Attendee.findOne({ encryptedQR });

    if (!attendee) {
      return res
        .status(404)
        .json({ message: "Attendee not found for this QR code" });
    }

    attendee.attended = true;
    //await attendee.save();

    res.json({ message: "Attendance marked", attendee });
  } catch (err) {
    console.error("Error marking attendance:", err);
    res.status(500).json({ message: "Failed to mark attendance" });
  }
};

export const countList = async (req, res) => {
  try {
    //const users = await Attendee.find();

    //let registered = users.length;
    //let attended = users.filter((u) => u.attended).length;

    const yearMap = {
      2024: "firstYear",
      2023: "secondYear",
      2022: "thirdYear",
      2021: "fourthYear",
    };

    let yearCounts = {
      firstYear: 0,
      secondYear: 0,
      thirdYear: 0,
      fourthYear: 0,
    };

    {/*
      users.forEach((user) => {
      const match = user.indexNumber.match(/AS(\d{4})/);
      if (match) {
        const year = match[1];
        const key = yearMap[year];
        if (key) {
          yearCounts[key]++;
        }
      }
    }); */}

    {
      /*
      res.json({
      registered,
      attended,
      ...yearCounts
    }); */
    }

      res.json({
      registered: 200,
      attended: 100,
      yearWise: {
        firstYear: { attended: 1, pending: 2 },
        secondYear: { attended: 3, pending: 4 },
        thirdYear: { attended: 5, pending: 6},
        fourthYear: { attended: 7, pending: 8 },
      },
    });
  } catch (err) {
    console.error("Error fetching counts:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
