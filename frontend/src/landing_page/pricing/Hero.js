import React from 'react';

function Hero() {
    return (  
        <div className="container">
            <div className="row p-5 mt-5 bordger-bottom text-center ">
                <h1>Charges</h1>
                <p className='text-muted fs-5'>List of all charges and taxes</p>
                <div className="col-4 p-5">
                    <img src="Media/Images/pricingEquity.svg" alt="" />
                    <h2>Free equity delivery</h2>
                    <p className='text-muted '>All equity delivery investments (NSE, BSE),<br />are absolutely free — ₹ 0 brokerage.</p>
                </div>
                <div className="col-4 p-5">
                    <img src="Media/Images/intradayTrades.svg" alt="" />
                    <h2>Intraday and F&O Trades</h2>
                    <p className='text-muted'>Flat ₹ 20 or 0.03% (whichever is lower) per <br />executed order on intraday trades across <br /> equity, currency, and commodity trades. Flat <br /> ₹20 on all option trades.</p>
                </div>
                <div className="col-4 p-5">
                    <img src="Media/Images/pricingEquity.svg" alt="" />
                    <h2>Free direct MF</h2>
                    <p className='text-muted' >All direct mutual fund investments are <br />absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
            </div>
        </div>
    );
}

export default Hero;