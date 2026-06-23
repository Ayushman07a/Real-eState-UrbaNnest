import React from "react";

export const Features = (props) => {
  return (
    <div id="features" className="text-center">
      <div className="container">
        <div className="col-md-10 col-md-offset-1 section-title">
          {/* CHANGED: "Features" → "Why Choose UrbanNest" */}
          <h2>Why Choose UrbanNest</h2>
          {/* ADDED: subtitle paragraph for context */}
          <p style={{ fontSize: "16px", color: "#777", marginTop: "10px" }}>
            We don't just find properties — we find the right home for the right
            family.
          </p>
        </div>
        <div className="row">
          {props.data
            ? props.data.map((d, i) => (
                <div key={`${d.title}-${i}`} className="col-xs-6 col-md-3">
                  {" "}
                  <i className={d.icon}></i>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              ))
            : "Loading..."}
        </div>
      </div>
    </div>
  );
};
