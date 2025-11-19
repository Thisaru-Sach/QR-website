import { useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";

function AttendeeListFile() {
  const [file, setFile] = useState(null);
  const [parsedData, setParsedData] = useState([]);
  const [uploadResults, setUploadResults] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);

    if (selectedFile) {
      const reader = new FileReader();

      reader.onload = (event) => {
        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: "array" });

        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(sheet, { defval: "" });

        console.log("Parsed file data:", jsonData);
        setParsedData(jsonData);
      };

      reader.readAsArrayBuffer(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!parsedData.length) return;

    try {
      const res = await axios.post("http://localhost:5000/api/qr/regList", {
        attendees: parsedData,
      });
      console.log("Upload success:", res.data);
      setUploadResults(res.data.data);
      setShowModal(true);
    } catch (err) {
      console.error("Upload error:", err.response?.data || err.message);
    }
  };

  const handleReset = () => {
    setFile(null);
    setParsedData([]);
    setUploadResults([]);
    setShowModal(false);
  };

  return (
    <>
      <div>
        <div className="container mt-5 px-5 py-5" id="featured-3">
          <div className="mt-3 w-lg-75">
            <h2 id="scrollspyHeading5" className="display-4">
              Batch Entry
            </h2>
            <form onSubmit={handleUpload}>
              <div className="mb-2">
                <label className="w-50 form-label" htmlFor="">
                  Input ExcelSheet File
                </label>
                <input
                  className="form-control"
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={(e) => handleFileChange(e)}
                  required
                />
                {file && (
                  <p className="text-muted">Selected file: {file.name}</p>
                )}
              </div>
              <div className="d-flex justify-content-evenly">
                <button
                  onClick={handleReset}
                  className="btn m-2 bg-white border-primary"
                >
                  Reset
                </button>
                <button
                  type="submit"
                  className="btn m-2 bg-primary"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
        {/* ✅ Custom Modal */}
        {showModal && (
          <div className="modal fade show d-block" tabIndex="-1" role="dialog">
            <div
              className="modal-dialog modal-lg modal-dialog-centered"
              role="document"
            >
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Email Dispatch Summary</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => {
                      setShowModal(false);
                      handleReset();
                    }}
                  ></button>
                </div>
                <div className="modal-body">
                  <div className="table-responsive">
                    <table className="table table-bordered table-striped">
                      <thead className="table-light">
                        <tr>
                          <th>#</th>
                          <th>Name</th>
                          <th>Index No</th>
                          <th>Email</th>
                          <th>Status</th>
                          <th>Error Message</th>
                        </tr>
                      </thead>
                      <tbody>
                        {uploadResults.map((entry, idx) => (
                          <tr key={idx}>
                            <td>{idx + 1}</td>
                            <td>{entry.name}</td>
                            <td>{entry.indexNo}</td>
                            <td>{entry.email}</td>
                            <td
                              className={
                                entry.emailStatus === "sent"
                                  ? "text-success"
                                  : "text-danger"
                              }
                            >
                              {entry.emailStatus}
                            </td>
                            <td>{entry.errorMessage || "-"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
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
      </div>
    </>
  );
}

export default AttendeeListFile;
