import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Score Spark Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platform.
        </p>
        <div className="col-4 p-3 mt-5">
          <img src="./media/Images/smallcaseLogo.png" />
          <p className="text-small text-muted">Thematic investment platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="./media/Images/streakLogo.png"
            style={{ height: "50%", width: "50%" }}
          />
          <p className="text-small text-muted">Algo & strategy platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="./media/Images/sensibullLogo.svg"
            style={{ height: "40%", width: "50%" }}
          />
          <p className="text-small text-muted">Options trading platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="./media/Images/zerodhaFundhouse.png"
            style={{ height: "50%", width: "60%" }}
          />
          <p className="text-small text-muted">Asset management</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="./media/Images/goldenpiLogo.png"
            style={{ height: "50%", width: "60%" }}
          />
          <p className="text-small text-muted">Bonds trading platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="./media/Images/dittoLogo.png"
            style={{ height: "30%", width: "30%" }}
          />
          <p className="text-small text-muted">Insurance</p>
        </div>
        <button
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ margin: "0 auto", width: "20%", display: "block" }}
          onClick={() =>
            (window.location.href =
              "https://space-spark-frontend.vercel.app/signup")
          }
        >
          Signup Now
        </button>
      </div>
    </div>
  );
}

export default Universe;
