import React from 'react';
function Hero() {
    return ( 
    <div className='container p-5 '>
        <div className='row text-center'>
            <img src="Media/Images/homeHero.png" alt="HeroImage" className= "mb-5" />
            <h1 className='mt-5'>Inverst In Everything</h1>
            <p>Online platform to invest in stocks, IPOs, derivatives, mutual funds, ETFs, bonds, and more.</p>
            <button className="p-2 btn btn-primary fs-5 mb-5" style={{width:"20%", margin:"0 auto", backgroundColor:"#387ED1"}}> Sign up for free</button>
        </div>


    </div>
    );
}

export default Hero;