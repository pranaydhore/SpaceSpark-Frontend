import React from 'react';
 function Awards() {
    return ( 
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6 p-5'>
                    <img src='media/Images/largestBroker.svg'/>
                </div>
                <div className='col-6 p-5 mt-3'>
                    <h1>Largest stock broker in India</h1>
                    <p className='mt-4'>“From beginners to seasoned investors, our platform brings you the confidence, clarity, and control you need to trade smarter and grow your wealth.”</p>
                    <div className='row mt-4'>
                        <div className='col-6'>
                            <ul>
                                <li><p>Real-time trading, anytime.</p></li>
                                <li><p>Smart moves, strong returns.</p></li>
                                <li><p>Invest simple. Profit big.</p></li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                                <li><p>Real-time trading, anytime.</p></li>
                                <li><p>Smart moves, strong returns.</p></li>
                                <li><p>Invest simple. Profit big.</p></li>
                            </ul>
                        </div>
                    </div>
                    <img className='mt-4' src="media/Images/pressLogos.png" style={{width:"95%"}}/>
                </div>
            </div>
        </div>
     );
 }
 
 export default Awards;