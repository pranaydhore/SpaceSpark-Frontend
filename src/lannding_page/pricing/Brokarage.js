import React from 'react';

function Brokarage() {
    return ( 
        <div className='container'>
         <div className='row p-5 mt-5 border-top'>
        <div className='col-6 p-4'>
            <a href='/' style={{textDecoration:"none"}}><h3 className='fs-4 p-3'>Brokerage calculator</h3></a>
            <ul style={{textAlign:"left",lineHeight:"1.8"}}>
                <li>A brokerage calculator is a simple tool for traders.</li>
                <li>It quickly calculates brokerage charges on trades.</li>
                <li>It also includes taxes and extra fees.</li>
                <li>This makes trading costs transparent and clear.</li>
                <li>Traders can plan their investments better.</li>
                <li>It helps avoid unexpected charges while trading.</li>
            </ul>
            </div>
            <div className='col-6 p-4'>
            <a href="/" style={{textDecoration:"none"}}><h3 className='fs-4 p-3'>List of charges</h3></a>
            <ul style={{textAlign:"left"}}>
                <li>Brokerage Charges – Fees charged by the broker for executing trades.</li>
                <li>Securities Transaction Tax (STT) – A government tax on buying and selling securities.</li>
                <li>Exchange Transaction Charges – Fees collected by stock exchanges (NSE, BSE).</li>
                <li>Goods and Services Tax (GST) – 18% applied on brokerage + exchange charges.</li>
                {/* <li>SEBI Turnover Charges – A small fee charged by the regulator SEBI.</li> */}
                {/* <li>Stamp Duty – State government duty applied on buy-side of trades.</li> */}

            </ul>
            </div>
        </div>
       </div>
     );
}

export default Brokarage;