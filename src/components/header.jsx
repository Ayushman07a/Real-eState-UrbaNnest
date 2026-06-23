import React from "react";

export const Header = (props) => {
  return (
    <header id="header">
      <div className="intro">
        <div className="overlay">
          <div className="container">
            <div className="row">
              <div className="col-md-8 col-md-offset-2 intro-text">
                <h1>
                  {props.data ? props.data.title : "Loading"}
                  <span></span>
                </h1>
                <p>{props.data ? props.data.paragraph : "Loading"}</p>
                {/* CHANGED: "Learn More" → "Explore Properties" */}
                <a
                  href="#portfolio"
                  className="btn btn-custom btn-lg page-scroll"
                >
                  Explore Properties
                </a>{" "}
                {/* ADDED: Secondary CTA button for contact */}
                <a
                  href="#contact"
                  className="btn btn-outline btn-lg page-scroll"
                  style={{
                    marginLeft: "15px",
                    color: "#fff",
                    border: "2px solid #fff",
                    borderRadius: "25px",
                    padding: "14px 34px",
                    fontFamily: "Raleway, sans-serif",
                    textTransform: "uppercase",
                    fontSize: "15px",
                    fontWeight: "500",
                    letterSpacing: "1px",
                    transition: "all 0.5s linear",
                  }}
                >
                  Book Free Consultation
                </a>{" "}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
