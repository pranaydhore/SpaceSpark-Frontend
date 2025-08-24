import React from "react";

function OpenAccount() {
  return (
    <div className="container p-5 mt-5">
      <div className="row text-center">
        {/* <img src='media/Images/homeHero.png' alt='Hero Image'className='mb-5'/> */}
        <h1 className="mt-5">Open a Score Spark Account</h1>
        <p className="mt-3">
          “Empowering investors with real-time market insights, advanced tools,
          and a seamless trading experience to make smarter financial
          decisions.”
        </p>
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

export default OpenAccount;
