function ToggleBtn(props) {
    return(
        <>
        <div className="selection">
            <ul
              className="nav nav-pills nav-fill gap-2 p-1 small main-color rounded-5 shadow-sm"
              id="pillNav2"
              role="tablist"
              style={{
                "--bs-nav-link-color": "var(--bs-white)",
                "--bs-nav-pills-link-active-color": "var(--bs-primary)",
                "--bs-nav-pills-link-active-bg": "var(--bs-white)",
              }}
            >
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link active rounded-5"
                  id="batchRegSlideBtn"
                  onClick={() => props.SingleRegSlideChange()}
                  data-bs-toggle="tab"
                  type="button"
                  role="tab"
                  aria-selected="false"
                >
                  Single Entry
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link rounded-5"
                  id="singleRegSlideBtn"
                  onClick={() => props.BatchRegSlideChange()}
                  data-bs-toggle="tab"
                  type="button"
                  role="tab"
                  aria-selected="false"
                >
                  Batch Entry
                </button>
              </li>
            </ul>
          </div>
        </>
    );
}

export default ToggleBtn;