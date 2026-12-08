import React from "react";
import {Link} from "react-router-dom";

function NotFound() {
  return (
    <div className="container p-5 ">
      <div className="row text-center">
        {/* <img src="Media/Images/homeHero.png" alt="HeroImage" className= "mb-5" /> */}
        <h1 className="mt-5 mb-5">404 Not Found</h1>
        <p>
          Sorry the page that you were looking for doesn't exist. Please go back to the{" "}
        </p>
        
      </div>
    </div>
  );
}

export default NotFound;
