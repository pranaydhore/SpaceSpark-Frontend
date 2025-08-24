import React from 'react';

function Stats() {
    return ( 
        <div className='container p-3'>
            <div className='row p-5'>
                <div className='col-6 p-5'>
                    <h1 className='fs-2 mb-5'>Trust with confidence</h1>
                    <h2 className='fs-4'>Secure Transactions</h2>
                    <p className='text-muted'>We ensure bank-level encryption and advanced security protocols, protecting your money and data so you can trade with complete trust and confidence every time.</p>
                    <h2 className='fs-4'>Transparent Pricing</h2>
                    <p className='text-muted'>No hidden charges or unfair practices—just simple, clear, and transparent pricing that helps you focus on trading without worrying about unexpected costs or fees.</p>
                    <h2 className='fs-4'>Reliable Platform</h2>
                    <p className='text-muted'>With 99.9% uptime and lightning-fast order execution, our platform guarantees a smooth, reliable trading experience you can always count on without interruptions.</p>
                    <h2 className='fs-4'>Customer Support</h2>
                    <p className='text-muted'>Our dedicated support team is always available to answer questions, resolve issues, and guide you toward hassle-free trading with confidence, clarity, and reliability guaranteed.</p>
                </div>
                <div className='col-6 p-5'>
                    <img src='media/Images/ecosystem.png' alt='ecosystem image' style={{width:"100%"}}/>
                    <div className='text-center'>
                        <a href='#' className='mx-5' style={{textDecoration:"none"}}>Expore our products <i className="fa-solid fa-arrow-right"></i></a>
                        <a href='#' style={{textDecoration:"none"}}>Try Kite demo</a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Stats;