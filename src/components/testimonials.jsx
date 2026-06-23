import React from "react";

export const Testimonials = (props) => {
  return (
    <div id="testimonials">
      <div className="container">
        <div className="section-title text-center">
          {/* KEPT: section title - already good */}
          <h2>What Our Clients Say</h2>
          {/* ADDED: subtitle */}
          <p style={{ fontSize: "16px", color: "#777", marginTop: "-10px", marginBottom: "40px" }}>
            Over 5,000 happy families and investors trust UrbanNest Realty.
          </p>
        </div>
        <div className="row">
          {props.data
            ? props.data.map((d, i) => (
                <div key={`${d.name}-${i}`} className="col-md-4">
                  <div className="testimonial">
                    <div className="testimonial-image">
                      {" "}
                      <img src={d.img} alt={d.name} />{" "}
                    </div>
                    <div className="testimonial-content">
                      {/* ADDED: star rating display */}
                      <div style={{ color: "#f5a623", marginBottom: "6px", fontSize: "13px" }}>
                        ★★★★★
                      </div>
                      <p>"{d.text}"</p>
                      <div className="testimonial-meta"> — {d.name} </div>
                    </div>
                  </div>
                </div>
              ))
            : "loading"}
        </div>
      </div>
    </div>
  );
};
