import React from "react";

function Hero() {
  return (
    <div className="container border-bottom mb-5">
      <div className="row text-center my-5 p-5 ">
        <h1 className="fs-1 mb-2">Zerodha Products </h1>
        <h4 className="fs-5 text-muted mt-3"> Sleek, modern, and intuitive trading platforms </h4>
        <p className="mt-3">
          {" "}
          Check out our <a href="/" style={{textDecoration:'none'}}>investment offerings <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>{" "}
        </p>
      </div>
    </div>
  );
}

export default Hero;