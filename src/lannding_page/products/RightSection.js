import React from 'react';

function RightSection({ 
  imageURL, 
  productName, 
  productDescription, 
  tryDemo, 
  learnMore, 
  googlePlay, 
  appStore 
}) {
  return ( 
    <div className="container my-5">
      <div className="row d-flex align-items-center justify-content-between">
        
        {/* Text Left */}
        <div className="col-md-5 p-4 order-2 order-md-1">
          <h1>{productName}</h1>
          <p className="text-muted">{productDescription}</p>

          <div className="mb-3">
            <a href={tryDemo} className="btn btn-primary me-3">Try Demo</a>
            <a href={learnMore} className="btn btn-outline-secondary">Learn More</a>
          </div>

          {/* <div className="d-flex align-items-center">
            <a href={googlePlay}>
              <img src="./media/Images/googlePlayBadge.svg" alt="Google Play" className="me-3" />
            </a>
            <a href={appStore}>
              <img src="./media/Images/appstoreBadge.svg" alt="App Store" />
            </a>
          </div>  */}
        </div>

        {/* Image Right */}
        <div className="col-md-5 d-flex justify-content-center order-1 order-md-2">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>

      </div>
    </div>
  );
}

export default RightSection;
