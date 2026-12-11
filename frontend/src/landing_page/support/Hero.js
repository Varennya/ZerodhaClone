import React from 'react';

function Hero() {
    return (  
        <section className="container-fluid" id='support-hero'>
            <div className=" p-5 " id
            ='supportWrapper'>
                <h4>Support Portal</h4>
                <a href="" style={{color:'white', textDecoration:'none'}}>Track Tickets</a>

            </div>
             <div className=" row p-3 m-5"  >
                <div className="col-6 p-5 ">
                    <h1 className='fs-3'>Search for an answer or browse help topics to create a ticket </h1>
                    <input placeholder='Eg. how do I activate F&O'/><br />
                    <a href="/" style={{marginLeft:"30px"}}>Track account opening</a>
                    <a href="" style={{marginLeft:"30px"}}>Track Segment Activation</a>
                    <a href="" style={{marginLeft:"30px"}}>Intraday margins</a>
                    <a href="" style={{marginLeft:"30px"}}>Kite user manual </a>
                </div>
                <div className="col-6 p-3 ">
                    <h1 className='fs-2'>Featured</h1>

                    <ol className='fs-4'>
                        <li><a href="/">Current Takeovers and Delisting - January 2024</a></li>
                        <li><a href="">Latest Intraday leverages - MIS& CO</a></li>
                    </ol>
                </div>
            </div>
        </section>
    );
}

export default Hero;