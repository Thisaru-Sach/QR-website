import { useState } from "react";
import axios from "axios";

function AttendeeRegForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [indexNo, setIndexNo] = useState("");
  const [qrImage, setQrImage] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { name: name, indexNo: indexNo, email: email };
    try {
      const res = await axios.post(
        "http://localhost:5000/api/qr/regindividual",
        data,
        {
          responseType: "arraybuffer",
        }
      );
      const blob = new Blob([res.data], { type: "image/jpeg" });
      const imageUrl = URL.createObjectURL(blob);
      setQrImage(imageUrl);
      setShowModal(true);
    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setIndexNo("");
  };

  return (
    <>
      <div className="container px-5 py-5" id="featured-3">
        <div className="d-flex flex-row-reverse justify-content-center">
          <div className="mt-3 w-lg-75">
            <h2 id="scrollspyHeading5" className="display-4">
              Single Entry
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-2">
                <label className="w-25 form-label" htmlFor="">
                  Name
                </label>
                <input
                  className="form-control"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="mb-2">
                <label className="w-25 form-label" htmlFor="">
                  Index
                </label>
                <input
                  className="form-control"
                  type="text"
                  value={indexNo}
                  onChange={(e) => setIndexNo(e.target.value)}
                  required
                />
              </div>
              <div className="mb-2">
                <label className="w-25 form-label" htmlFor="">
                  Email
                </label>
                <input
                  className="form-control"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="d-flex justify-content-evenly">
                <button
                  onClick={handleReset}
                  className="btn m-2 bg-white border-primary"
                >
                  Reset
                </button>
                <button type="submit" className="btn m-2 bg-primary">
                  Submit
                </button>
              </div>
            </form>
          </div>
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
                <h5 className="modal-title">QR Code</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => {
                    setShowModal(false);
                    handleReset();
                  }}
                ></button>
              </div>
              <div className="modal-body text-center">
                {qrImage && (
                  <img src={qrImage} alt="QR Code" className="img-fluid" />
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setShowModal(false);
                    handleReset();
                  }}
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

export default AttendeeRegForm;
