import React from 'react';

function Education() {
    return ( 
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6 '>
                    <img src='media/Images/education.svg' style={{width:"75%"}} alt='education image'/>
                </div>
                <div className='col-6'>
                    <h1 className='mb-3 fs-2'>Free and open market education</h1>
                    <p>Gain unlimited access to expert learning resources, tutorials, and real-time insights—empowering traders of all levels with knowledge to trade smarter and succeed confidently.</p>
                    <a href='#' style={{textDecoration:"none"}}>Versity <i className="fa-solid fa-arrow-right"></i></a>
                    <p className='mt-5'>Stock trading means buying and selling company shares in the market. Investors profit from price movements, dividends, and growth, making trading both opportunity-driven and risky.</p>
                    <a href='#' style={{textDecoration:"none"}}>Trading Q&A <i className="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>
        </div>
     );
}

export default Education;