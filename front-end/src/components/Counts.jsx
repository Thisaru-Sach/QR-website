import { useEffect, useState } from "react";
import axios from "axios";

function Counts() {
  const [eventCounts, setEventCounts] = useState({
    registered: 0,
    attended: 0,
  });

  const [yearWise, setYearWise] = useState({
    firstYear: { attended: 0, pending: 0 },
    secondYear: { attended: 0, pending: 0 },
    thirdYear: { attended: 0, pending: 0 },
    fourthYear: { attended: 0, pending: 0 },
  });

  const fetchCounts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/qr/counts");
      setEventCounts({
        registered: response.data.registered,
        attended: response.data.attended,
      });
      setYearWise({
    firstYear: { attended: response.data.yearWise.firstYear.attended, pending: response.data.yearWise.firstYear.attended },
    secondYear: { attended: response.data.yearWise.secondYear.attended, pending: response.data.yearWise.secondYear.attended },
    thirdYear: { attended: response.data.yearWise.thirdYear.attended, pending: response.data.yearWise.thirdYear.attended },
    fourthYear: { attended: response.data.yearWise.fourthYear.attended, pending: response.data.yearWise.fourthYear.attended },
  }); 
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchCounts();
  }, []);

  return (
    <>
      <div className="count-window w-100 d-flex justify-content-evenly flex-wrap">
        {/* Event Counts */}
        <div className="col-md-3 px-3 text-center rounded shadow-sm m-2">
          <h4 className="pb-3">Registered</h4>
          <h4>{eventCounts.registered}</h4>
        </div>
        <div className="col-md-3 px-3 text-center rounded shadow-sm m-2">
          <h4 className="pb-3">Attended</h4>
          <h4>{eventCounts.attended}</h4>
        </div>

        {/* Year-wise Breakdown */}
        <div className="col-md-5 px-3 text-center rounded shadow-sm m-2">
          <h4>Year-wise Attendance</h4>
          <table className="table table-bordered text-white">
            <thead>
              <tr>
                <th>Year</th>
                <th>Attended</th>
                <th>Pending</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1st Year</td>
                <td>{yearWise.firstYear.attended}</td>
                <td>{yearWise.firstYear.pending}</td>
              </tr>
              <tr>
                <td>2nd Year</td>
                <td>{yearWise.secondYear.attended}</td>
                <td>{yearWise.secondYear.pending}</td>
              </tr>
              <tr>
                <td>3rd Year</td>
                <td>{yearWise.thirdYear.attended}</td>
                <td>{yearWise.thirdYear.pending}</td>
              </tr>
              <tr>
                <td>4th Year</td>
                <td>{yearWise.fourthYear.attended}</td>
                <td>{yearWise.fourthYear.pending}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Counts;
