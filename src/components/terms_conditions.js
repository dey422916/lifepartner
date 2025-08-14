import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../features.css";
// import $ from "jquery";

function Terms_conditions() {
  useEffect(() => {
    document.getElementById("features").style.color = "#c82a2a";
  }, []);

  return (
    <>

      <section className="about-section">
        <div className="auto-container">
          <div className="row">
            <div className="content-column col-lg-12 col-md-12 col-sm-12">
              <div className="inner-column">
                <div className="sec-title">
                  <span className="title">Terms & Conditions</span>
                  <p style={{ textAlign: "justify" }}>
                    <span style={{ backgroundColor: "#fff", color: "#4d4d4d" }}>
                      Matrimonial Service
                    </span>{" "}
                    Provider <strong>readymatrimonial.in</strong> reserves the
                    right in its sole discretion to review the activity &
                    status of each account & block the account of a Member
                    based on such review.
                  </p>
                  <p style={{ textAlign: "justify" }}>
                    Members/Users are solely responsible for their interactions
                    with other members. <strong>readymatrimonial.in</strong>{" "}
                    reserves the right, but has no obligation, to monitor
                    disputes between you and other Members. In its sole
                    discretion readymatrimonial.in, can take appropriate action
                    against any members but not obliged to share such action
                    with other members under any circumstances.
                  </p>
                  <p style={{ textAlign: "justify" }}>
                    Member cannot use any automated processes/program/scripts to
                    view contents or perform any activities on{" "}
                    <strong>readymatrimonial.in</strong>
                  </p>
                  <p style={{ textAlign: "justify" }}>
                    Creation of multiple profiles for the same person is not
                    allowed. Service Provider <strong>readymatrimonial.in</strong>{" "}
                    reserves the right to deactivate such profiles without any
                    prior notice/intimation and refund of subscription fees to
                    users in its sole discretion.
                  </p>
                  <p style={{ textAlign: "justify" }}>
                    readymatrimonial.in reserves the rights at any time to
                    modify or discontinue, temporarily or permanently, the
                    website with or without notice. Member agrees that
                    readymatrimonial.in shall not be liable to you or any third
                    party for any modification, suspension or discontinuance of
                    the Service.
                  </p>
                  <p style={{ textAlign: "justify" }}>
                    When communicating with our customer care representatives,
                    Member/User undertakes to present their good behavior. Bad
                    behavior includes abusive language, obscene acts, offensive
                    conduct, sexist remarks, threats, or any inappropriate
                    behavior.
                  </p>
                  <p style={{ textAlign: "justify" }}>
                    Calls with customer care may be recorded for quality
                    assurance. Any bad behavior may result in immediate
                    termination of membership without refund.
                  </p>
                  <p style={{ textAlign: "justify" }}>
                    We reserve the right to block members from certain IP
                    addresses to protect the integrity of the service.
                  </p>
                  <p style={{ textAlign: "justify" }}>
                    Any illegal, inappropriate, or abusive conduct can result in
                    investigation and termination of membership without refund.
                  </p>
                  <p style={{ textAlign: "justify" }}>
                    Impersonation, stalking, harassment, and transmission of
                    harmful material are strictly prohibited.
                  </p>
                  <p style={{ textAlign: "justify" }}>
                    Users must not engage in commercial activities, send junk
                    mail, or promote misleading/illegal content.
                  </p>
                  <p style={{ textAlign: "justify" }}>
                    Users must not exploit minors or solicit personal
                    information from them.
                  </p>
                  <p style={{ textAlign: "justify" }}>
                    This is a matrimonial site intended for adults only, not for
                    minors.
                  </p>
                  <p style={{ textAlign: "justify" }}>
                    Users must comply with all applicable laws of their country
                    and where the site operates.
                  </p>
                  <p style={{ textAlign: "justify" }}>
                    readymatrimonial.in reserves the right to take legal action
                    for violations, including removal of content, membership
                    termination, and civil or criminal proceedings.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subscribe Section */}
      <section className="subscribe-section">
        <div className="auto-container">
          <div className="content-box">
            <div className="row">
              <div className="form-column col-lg-12">
                <div className="form-group">
                  <h6 className="footer1">
                    This website is strictly used for Matrimony purposes and is
                    not a dating website. Posting of obscene material is
                    strictly prohibited.
                  </h6>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CSS styles (can be moved to external CSS file) */}
      <style>{`
        @media only screen and (max-width: 768px) {
          .buy-script {
            height: 60px;
          }
        }

        .footer1 {
          font-family: revert;
          font-weight: 300;
          font-size: 14px;
          color: white;
          margin-bottom: 20px;
        }
      `}</style>
    </>
  );
}

export default Terms_conditions;
