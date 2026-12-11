import React from 'react';

function RightSection({imageURL,
  productName,
  productDescription,
  learnMore,
  }) {
    return (  
        <div className="container">
            <div className="row">
                <div className="col-6 my-5 p-5">
                    <h1>{productName}</h1>
                    <p className='text-muted'> {productDescription}</p>
                    <div >   
                        <a href="/" >{learnMore}</a>
                    </div>
                </div>
                <div className="col-6">
                    <img src={imageURL} alt="" />
                </div>
            </div>
        </div>
    );
}

export default RightSection;