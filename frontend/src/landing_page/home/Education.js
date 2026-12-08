import React from "react";
function Education() {
  return (
    <div className="contain">
      <div className="row">
        <div className="col-6">

            <img src="Media/Images/education.svg" alt="Education"  style={{width: "60%"}}/>
        </div>
        
        <div className="col-6 tp-5 p-5">
          <h1 className='mb-3 fs-2'>Free and open market education</h1>

          <p>
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>

          <a href="/" style={{ textDecoration: "none" }} className='mb-3'>
            {" "}
            Versity{" "}
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>

          <p>
            TradingQ&A, the most active trading and investment community in India for all your market related queries.
          </p>

          <a href="/" style={{ textDecoration: "none" }}>
            {" "}
            Trading Q&A {" "}
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
