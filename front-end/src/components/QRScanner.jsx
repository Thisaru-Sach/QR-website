import React, { useEffect, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import axios from "axios";

function QRScanner() {
  const [data, setData] = useState("No result");
  const [status, setStatus] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [name, setName] =useState("");
  const [indexNo, setIndexNo] =useState("");

  useEffect(() => {
    const scanner = new Html5QrcodeScanner("qr-reader", {
      fps: 10,
      qrbox: 250,
    });

    scanner.render(
      async (decodedText, decodedResult) => {
        console.log("QR Code Scanned:", decodedText);
        setData(decodedText);

        try {
          const res = await axios.post("http://localhost:5000/api/qr/scan", {
            encryptedQR: decodedText,
          });
          setStatus(
            `✅ Attendance marked for ${
              res.data.attendee?.indexNo || "unknown"
            }`
          );
          setName(res.data.attendee.name);
          setIndexNo(res.data.attendee.indexNo);
          console.log(res);
          if (res.data.attendee) {

            setShowModal(true);
          }
        } catch (err) {
          console.error("Error sending QR to backend:", err);
          setStatus("❌ Failed to mark attendance");
        }
      },
      (errorMessage) => {
        console.warn("QR Scan Error:", errorMessage);
      }
    );

    return () => {};
  }, []);

  return (
    <>
      <div>
        <div className="w-100 d-flex justify-content-center flex-column align-items-center">
          <h3>Scan QR Code</h3>
          <div id="qr-reader" style={{ width: "500px" }}></div>
          <p className="mt-3">Scanned Data: {data}</p>
          {status && <p className="mt-2">{status}</p>}
        </div>
      </div>
      {showModal && (
        <div
          className="modal show fade"
          style={{ display: "block" }}
          tabIndex="-1"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Attendee Details</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="d-flex justify-content-evenly modal-body text-center">
                <div className="w-25 align-text-start">
                  <h5 className="d-flex align-text-start">Name</h5>
                  <h5 className="d-flex align-text-start">Index No.</h5>
                  <h5 className="d-flex align-text-start">Status</h5>
                </div>
                <div className="align-text-start">
                  <p className="d-flex align-text-center">{name}</p>
                  <p className="d-flex align-text-center">{indexNo}</p>
                  <p className="d-flex align-text-center">{status}</p>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default QRScanner;
