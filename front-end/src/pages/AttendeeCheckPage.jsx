import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import QRScanner from "../components/QRScanner.jsx";
import Counts from "../components/Counts.jsx";

function AttendeeCheckPage() {
  return (
    <>
      <div>
        <Navbar page="check" />
        <div >
          <QRScanner />
          <Counts/>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default AttendeeCheckPage;
