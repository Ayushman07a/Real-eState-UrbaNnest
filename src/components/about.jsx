import React from "react";

export const About = (props) => {
  return (
    <div id="about">
      <div className="container">
        <div className="row">
          <div className="col-xs-12 col-md-6">
            {" "}
            {/* CHANGED: image alt text to describe real estate context */}
            <img src="img/about.jpg" className="img-responsive" alt="UrbanNest Realty office and team" />{" "}
          </div>
          <div className="col-xs-12 col-md-6">
            <div className="about-text">
              {/* CHANGED: "About Us" → "About UrbanNest Realty" */}
              <h2>About UrbanNest Realty</h2>
              <p>{props.data ? props.data.paragraph : "loading..."}</p>
              {/* CHANGED: "Why Choose Us?" → "What Sets Us Apart" */}
              <h3>What Sets Us Apart</h3>
              <div className="list-style">
                <div className="col-lg-6 col-sm-6 col-xs-12">
                  <ul>
                    {props.data
                      ? props.data.Why.map((d, i) => (
                          <li key={`${d}-${i}`}>{d}</li>
                        ))
                      : "loading"}
                  </ul>
                </div>
                <div className="col-lg-6 col-sm-6 col-xs-12">
                  <ul>
                    {props.data
                      ? props.data.Why2.map((d, i) => (
                          <li key={`${d}-${i}`}> {d}</li>
                        ))
                      : "loading"}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
