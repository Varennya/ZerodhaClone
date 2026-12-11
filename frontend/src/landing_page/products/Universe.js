import React from "react";

function Universe() {
  return (
    <div className="container">
      <div className="row text-center mt-5">
        <h2 className="mb-4">The Zerodha Universe</h2>

        <p className="mb-5 ">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4">
          <img src="Media/Images/smallcaseLogo.png" alt="small case" />
          <p className="text-small text-muted mt-5">
            Thematic investing platforms <br /> that helps you invest in
            diversified <br /> baskets of stocks on ETF'S
          </p>
        </div>
        <div className="col-4">
          <img
            src="Media/Images/streakLogo.png"
            alt="small case"
            style={{ width: "40%" }}
          />
          <p className="text-small text-muted mt-5">
            Systematic trading platform <br />
            that allows you to create and backfest <br />
            strategies without coding{" "}
          </p>
        </div>
        <div className="col-4">
          <img
            src="Media/Images/sensibullLogo.svg"
            alt="small case"
            style={{ width: "50%" }}
          />
          <p className="text-small text-muted mt-5">
            Optons trading platforms tahat lets you create strategies, analuze
            positions, and examine data points like open interest, FII/DII, and
            more{" "}
          </p>
        </div>
      </div>

      <div className="row text-center mt-5 mb-5">
        

        
        <div className="col-4">
          <img src="Media/Images/zerodhaFundhouse.png" alt="small case" style={{width:"60%"}} />
          <p className="text-small text-muted mt-5">
            Our asset management venture <br />that is creating simple and transparent index <br /> funds to help you save for your gaols 

          </p>
        </div>
        <div className="col-4">
          <img
            src="Media/Images/goldenpiLogo.png"
            alt="small case"
            style={{ width: "40%" }}
          />
          <p className="text-small text-muted mt-5">
            Bonds trading platform <br />
          </p>
        </div>
        <div className="col-4">
          <img
            src="Media/Images/dittoLogo.png"
            alt="small case"
            style={{ width: "40%" }}
          />
          <p className="text-small text-muted mt-5">
            Personalized advice on life <br /> and health insurance. No spam <br />and no mis-selling.
          </p>
        </div>
         <button className="p-2 btn btn-primary fs-5 mb-5 mt-5" style={{width:"30%", margin:"0 auto", backgroundColor:"#387ED1"}}> Sign up for free</button>
      </div>
    </div>
  );
}

export default Universe;
