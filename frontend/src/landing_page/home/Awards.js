import React from "react";
function Awards() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center align-items-center">
        <div className="col-6 mt-4 px-4">
          <img
            src="Media/Images/largestBroker.svg"
            alt=""
            style={{ width: "100%", maxWidth: "450px" }}
          />
        </div>

        <div className="col-6 px-4">
          <h1 text-align="left" style={{ fontSize: "2.5rem" }}>
            {" "}
            Largest stock broker in India
          </h1>
          <p text align="left">
            2+ million Zerodha clients contribute to over 15% of all volumes in
            India only by trading and investing in :{" "}
          </p>
          <div className="row mt-4">
            <div className="col-6" text align="left">
              <ul>
                <li>
                  <p>Future and Options</p>
                </li>
                <li>
                  <p>Commodity derivatives</p>
                </li>
                <li>
                  <p>Currency Derivatives</p>
                </li>
              </ul>
            </div>

            <div className="col-6" text align="left">
              <ul>
                <li>
                  <p>Stocks & IPOs</p>
                </li>
                <li>
                  <p>Direct Mutual Funds</p>
                </li>
                <li>
                  <p>Bonds and Govt. Securities</p>
                </li>
              </ul>
            </div>
          </div>
          <img
            src="Media/Images/pressLogos.png"
            alt=""
            style={{ width: "90%", marginTop: "10px" }}
          />
        </div>
      </div>
    </div>
  );
}

export default Awards;
