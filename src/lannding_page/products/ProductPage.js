import React from 'react';
import RightSection from './RightSection';
import LeftSection from './LeftSection';
import Universe from './Universe';
import Navbar from '../Navbar';
import Hero from './Hero';
import Footer from '../Footer';


 function ProductPage() {
    return ( 
        <>
        <Hero/>
        <LeftSection imageURL="./media/Images/kite.png" productName="Kite" productDescription="Our mission is to make investing accessible, affordable, and simple by delivering a seamless platform with zero hidden charges." tryDemo="" learnMore="" googlePlay="" appStore=""/>

        <RightSection imageURL="./media/Images/kiteconnect.png" productName="Kite Connect API" productDescription="Kite Connect API by Zerodha enables developers to build powerful trading platforms with real-time market data, advanced order management, portfolio tracking, and seamless integration for algorithmic and retail traders." tryDemo="" learnMore=""/>

        <LeftSection imageURL="./media/Images/coin.png" productName="Coin" productDescription="Collaboration and transparency drive our culture—everyone here works towards one goal: empowering investors." tryDemo="" learnMore="" googlePlay="" appStore=""/>

         <RightSection imageURL="./media/Images/console.png" productName="Console" productDescription="Kite Connect API by Zerodha enables developers to build powerful trading platforms with real-time market data, advanced order management, portfolio tracking, and seamless integration.
        ." tryDemo="" learnMore=""/>

        <LeftSection imageURL="./media/Images/varsity.png" productName="Varsity Mobile" productDescription="We work towards financial literacy by offering free resources, tutorials, and tools that teach responsible investing." tryDemo="" learnMore="" googlePlay="" appStore=""/>

        <Universe/>
        </>
     );
 }
 
 export default ProductPage;