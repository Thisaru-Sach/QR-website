function Footer() {
  return (
    <>
      <div data-bs-theme="dark">
        <footer className="pb-1 my-4 border-top">
          <ul className="nav justify-content-center border-bottom pb-1 mb-1">
            <li className="nav-item">
              <a
                href="/reg"
                className="nav-link px-2 text-body-secondary"
              >
                QR-Generator
              </a>
            </li>
            <li className="nav-item">
              <a
                href="/check"
                className="nav-link px-2 text-body-secondary"
              >
                QR-Checker
              </a>
            </li>
          </ul>

          <p className="text-center text-body-secondary">© 2025 Computer Science Association, USJP</p>
        </footer>
      </div>
    </>
  );
}

export default Footer;
