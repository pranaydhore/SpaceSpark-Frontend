import React from 'react';

function Hero() {
    return ( 
       <div className='container'>
        <div className='row p-5 mt-5 border-bottom text-center'>
            <h1>Pricing</h1>
            <h3 className='text-muted mt-3 fs-5'>Free equity investment and flat 20 traday and F&O trades</h3>
        </div>
         <div className='row p-5 mt-5 text-center'>
        <div className='col-4 p-4'>
            <img src='./media/Images/pricingEquity.svg'/>
            <h1 className='fs-3'>Free equity delivery</h1>
            <p className='text-muted'>Free equity delivery allows investors to buy stocks without brokerage charges when held beyond one trading day, encouraging long-term wealth creation through cost-efficient investments in equity markets</p>
            </div>
            <div className='col-4 p-4'>
            <img src='./media/Images/intradayTrades.svg'/>
            <h1 className='fs-3'>Intraday and F&O trades</h1>
            <p className='text-muted'>Intraday and F&O trades involve buying and selling within the same day or through futures and options, enabling traders to profit from short-term price movements and leverage.</p>
            </div>
            <div className='col-4 p-4'>
            <img src='./media/Images/pricingEquity.svg'/>
            <h1 className='fs-3'>Free direct MF</h1>
            <p className='text-muted'>Free direct mutual funds allow investors to invest without distributor commissions, offering higher returns, transparency, and cost efficiency by directly purchasing from the fund house without intermediaries.</p>
            </div>
        </div>
       </div>
     );
}

export default Hero;