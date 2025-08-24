import React from 'react';

function Pricing() {
    return ( 
        <div className='container '>
            <div className='row'>
                <div className='col-4'>
                    <h1 className='mb-3 fs-2'>Unbeatable pricing</h1>
                    <p>Enjoy the lowest trading costs with unmatched affordability, zero hidden fees, and maximum value, making every trade efficient, cost-friendly, and profitable for every investor.</p>
                    <a href='#' style={{textDecoration:"none"}}>See pricing <i className="fa-solid fa-arrow-right"></i></a>
                </div>
                <div className='col-2'></div>
                <div className='col-6 mb-5'>
                    <div className='row text-center'>
                        <div className='col p-3 border'>
                            <h1 className='mb-3'><i className="fa-solid fa-indian-rupee-sign"></i>0</h1>
                            <p>Free equity delivery and<br/> direct mutual funds</p>
                        </div>
                        <div className='col p-3 border'>
                            <h1  className='mb-3'> <i className="fa-solid fa-indian-rupee-sign"></i>20</h1>
                            <p>Intraday and F&O</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Pricing;