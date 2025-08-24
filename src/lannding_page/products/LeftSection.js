import React from 'react';

function LeftSection({ 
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
        
        {/* Left Column */}
        <div className="col-md-5 d-flex justify-content-center">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>
        
        {/* Right Column */}
        <div className="col-md-5 p-4">
          <h1>{productName}</h1>
          <p className="text-muted">{productDescription}</p>

          <div className="mb-3">
            <a href={tryDemo} className="btn btn-primary me-3">Try Demo</a>
            <a href={learnMore} className="btn btn-outline-secondary">Learn More</a>
          </div>

          <div className="d-flex align-items-center">
            <a href={googlePlay}>
              <img src="./media/Images/googlePlayBadge.svg" alt="Google Play" className="me-3" />
            </a>
            <a href={appStore}>
              <img src="./media/Images/appstoreBadge.svg" alt="App Store" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}

export default LeftSection;
