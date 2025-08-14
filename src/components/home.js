import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/css/doc.css";
import "../assets/css/bootstrap.css";
import "../assets/css/style.css";
import "../assets/css/font-awesome.css";
import "../assets/css/fonts.css";
import "../assets/css/animate.css";
// import "../assets/images/1.png"
// import { useNavigate } from "react-router-dom";

import "../home.css";
// import { Carousel } from "react-carousel-minimal";
import Videos from "../../src/weddingedit.mp4";
// import { Margin } from "@mui/icons-material";

function Home() {
  // const data = [
  //   {
  //     image:
  //       "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/GoldenGateBridge-001.jpg/1200px-GoldenGateBridge-001.jpg",
  //     caption: "San Francisco",
  //   },
  //   {
  //     image:
  //       "https://cdn.britannica.com/s:800x450,c:crop/35/204435-138-2F2B745A/Time-lapse-hyper-lapse-Isle-Skye-Scotland.jpg",
  //     caption: "Scotland",
  //   },
  //   {
  //     image:
  //       "https://static2.tripoto.com/media/filter/tst/img/735873/TripDocument/1537686560_1537686557954.jpg",
  //     caption: "Darjeeling",
  //   },
  //   {
  //     image:
  //       "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Palace_of_Fine_Arts_%2816794p%29.jpg/1200px-Palace_of_Fine_Arts_%2816794p%29.jpg",
  //     caption: "San Francisco",
  //   },
  //   {
  //     image:
  //       "https://i.natgeofe.com/n/f7732389-a045-402c-bf39-cb4eda39e786/scotland_travel_4x3.jpg",
  //     caption: "Scotland",
  //   },
  //   {
  //     image:
  //       "https://www.tusktravel.com/blog/wp-content/uploads/2020/07/Best-Time-to-Visit-Darjeeling-for-Honeymoon.jpg",
  //     caption: "Darjeeling",
  //   },
  //   {
  //     image:
  //       "https://www.omm.com/~/media/images/site/locations/san_francisco_780x520px.ashx",
  //     caption: "San Francisco",
  //   },
  //   {
  //     image:
  //       "https://images.ctfassets.net/bth3mlrehms2/6Ypj2Qd3m3jQk6ygmpsNAM/61d2f8cb9f939beed918971b9bc59bcd/Scotland.jpg?w=750&h=422&fl=progressive&q=50&fm=jpg",
  //     caption: "Scotland",
  //   },
  //   {
  //     image:
  //       "https://www.oyorooms.com/travel-guide/wp-content/uploads/2019/02/summer-7.jpg",
  //     caption: "Darjeeling",
  //   },
  // ];

  // const captionStyle = {
  //   fontSize: "2em",
  //   fontWeight: "bold",
  // };
  // const slideNumberStyle = {
  //   fontSize: "20px",
  //   fontWeight: "bold",
  // };

  return (
    <>
      {/* <div style={{ textAlign: "center" }}>
        <div style={{ padding: "0 0px" }}>
          <Carousel
            data={data}
            time={2000}
            width="100%"
            height="500px"
            captionStyle={captionStyle}
            // radius="10px"
            // slideNumber={true}
            slideNumberStyle={slideNumberStyle}
            captionPosition="bottom"
            automatic={true}
            dots={true}
            pauseIconColor="white"
            pauseIconSize="40px"
            slideBackgroundColor="darkgrey"
            slideImageFit="cover"
            // thumbnails={true}
            // thumbnailWidth="100px"
            style={{
              textAlign: "center",
              maxWidth: "100%",
              maxHeight: "500px",
              margin: "0px auto",
            }}
          />
        </div>
      </div> */}

      {/* Video Start */}
      <section>
        <div className="row">
          <div id="heroSection" className="hero">
            <video id="#video" muted autoPlay={"autoplay"} loop src={Videos} />

            <div className="getQuote">
              <a href="#contact">
                <button className="btn"> Get Quote</button>
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* Video End*/}

      {/* card slider section Start */}
      <section>
        <div className="row horizCard">
          <div className="container py-3">
            <div className="title h1 text-center">
              Make Promises
            </div>

            <div className="cardf">
              <div className="row ">
                <div className="col-md-7 px-3">
                  <div className="card-block smallcard px-6">
                    <h4 className="card-title">
                      Make Promises{" "}
                    </h4>
                    <p className="card-text">
                      The Carousel code can be replaced with an img src, no
                      problem. The added CSS brings shadow to the card and some
                      adjustments to the prev/next buttons and the indicators is
                      rounded now. As in Bootstrap 3
                    </p>
                    <p className="card-text">
                      Made for usage, commonly searched for. Fork, like and use
                      it. Just move the carousel div above the col containing
                      the text for left alignment of images
                    </p>
                    <br />
                    <a href="#" className="mt-auto btn btn-primary  ">
                      Read More
                    </a>
                  </div>
                </div>

                <div className="col-md-5">
                  <div
                    id="CarouselTest"
                    className="carousel slide"
                    data-ride="carousel"
                  >
                    <ol className="carousel-indicators">
                      <li
                        data-target="#CarouselTest"
                        data-slide-to="0"
                        className="active"
                      ></li>
                      <li data-target="#CarouselTest" data-slide-to="1"></li>
                      <li data-target="#CarouselTest" data-slide-to="2"></li>
                    </ol>
                    <div className="carousel-inner">
                      <div className="carousel-item active">
                        <img
                          className="d-block threeslides"
                          // src="https://picsum.photos/450/300?image=1072"
                          src="/images/b14.jpg"
                          alt=""
                        />
                      </div>
                      <div className="carousel-item">
                        <img
                          className="d-block threeslides"
                          // src="https://picsum.photos/450/300?image=855
                          src="/images/b10.jpg"
                          alt=""
                        />
                      </div>
                      <div className="carousel-item">
                        <img
                          className="d-block threeslides"
                          // src="https://picsum.photos/450/300?image=355"
                          src="/images/b16.jpg"
                          alt=""
                        />
                      </div>
                      <a
                        className="carousel-control-prev"
                        href="#CarouselTest"
                        role="button"
                        data-slide="prev"
                      >
                        <span
                          className="carousel-control-prev-icon"
                          aria-hidden="true"
                        ></span>
                        <span className="sr-only">Previous</span>
                      </a>
                      <a
                        className="carousel-control-next"
                        href="#CarouselTest"
                        role="button"
                        data-slide="next"
                      >
                        <span
                          className="carousel-control-next-icon"
                          aria-hidden="true"
                        ></span>
                        <span className="sr-only">Next</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="container">
            <div className="cardf float-left" style={{ "width": "49%" }}>
              <div className="row twoslidespaddtop">
                <div className="col-sm-7">
                  <div className="card-block smallcard">
                    <h4 className="card-title">Find Your Perfect Match</h4>
                    <p>Join thousands of singles who’ve found love on our trusted platform.</p>
                    <p> Customize your profile, connect through secure messaging, and take the first step toward your life partner.</p>
                    <a href="#" className="btn btn-primary btn-sm ">
                      Read More
                    </a>
                  </div>
                </div>

                <div className="col-sm-5">
                  <img
                    className="d-block w-100 twoslides"
                    src="/images/b16.jpg"
                    alt=""
                  />
                </div>
              </div>
            </div>

            <div className="cardf float-right" style={{ "width": "49%" }}>
              <div className="row twoslidespaddtop">

                <div className="col-sm-7">
                  <div className="card-block smallcard">
                    <h4 className="card-title">Safe & Verified Profiles</h4>
                    <p>Every profile is screened to ensure authenticity and safety. </p>
                    <p> We prioritize genuine connections to help you build meaningful relationships that last a lifetime.</p>
                    <a href="#" className="btn btn-primary btn-sm ">
                      Read More
                    </a>
                  </div>
                </div>
                <div className="col-sm-5">
                  <img
                    className="d-block w-100 twoslides"
                    src="/images/b17.jpg"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* card slider section End */}

      {/* Hover Images Start */}

      <section className="fourcardsec">
        <div className="container mt-2">
          <div
            className="card card-block mb-2 cardTitle"
            style={{ backgroundColor: "#89160f", color: "#fff" }}
          >
            <h1 className="card-title">Events Management</h1>
          </div>
          <div className="row">
            <div className="col-md-3 col-sm-6 eachcard">
              <div className="card cardhover card-block fourimgblock">
                <h4 className="card-title text-right">
                  <i className="material-icons">Book</i>
                </h4>
                <img
                  src="/images/b16.jpg"
                  alt="Photo of sunset"
                />
                <h5 className="card-title mt-3 mb-3">Pre Wedding Photoshoot</h5>
                <p className="card-text">
                  Capture the chemistry and excitement before the big day with our pre-wedding photoshoot. Perfect for creating timeless memories in scenic locations, highlighting your love story through candid and styled portraits.
                </p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div className="card cardhover card-block fourimgblock">
                <h4 className="card-title text-right">
                  <i className="material-icons">Book</i>
                </h4>
                <img
                  src="/images/haldi2.jpg"
                  alt="Photo of sunset"
                />
                <h5 className="card-title mt-3 mb-3">Haldi Ceremony</h5>
                <p className="card-text">
                  A joyful and colorful ritual where turmeric paste is applied to the bride and groom to bless them with purity, prosperity, and a radiant glow before the wedding.
                </p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div className="card cardhover card-block fourimgblock">
                <h4 className="card-title text-right">
                  <i className="material-icons">Book</i>
                </h4>
                <img
                  src="/images/b13.jpg"
                  alt="Photo of sunset"
                />
                <h5 className="card-title mt-3 mb-3">Wedding</h5>
                <p className="card-text">
                  The sacred union of two souls celebrated with rituals like the pheras, sindoor, and mangalsutra, marking the beginning of a lifelong journey together in love and harmony.
                </p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div className="card cardhover card-block fourimgblock">
                <h4 className="card-title text-right">
                  <i className="material-icons">Book</i>
                </h4>
                <img
                  src="/images/b14.jpg"
                  alt="Photo of sunset"
                />
                <h5 className="card-title mt-3 mb-3">Pledge</h5>
                <p className="card-text">
                  The bride and groom take sacred vows during the Saptapadi, promising mutual respect, support, love, and lifelong companionship as they begin their journey as life partners.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hover images End */}

      <section class="newsec zigzagSec">
        <div class="zigzagSecPanel zigzagSecLayer">
          <div class="container">
            <div class="row">
              <div class="col-sm-6 wow fadeInRight">
                <div class="zigzagPic zigzagPicWhatsappInner">
                  <img src="/images/review2.jpeg" alt="find-life-partner" />
                </div>
              </div>
              <div class="col-sm-6">
                <div class="zigzagContent zigzagContentInner">
                  <h3>Find Your Perfect Life Partner</h3>
                  <ul>
                    <li><span>Create your profile and let our algorithm match you with compatible individuals based on your preferences and values.</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="zigzagSecPanel zigzagSecLayer">
          <div class="container">
            <div class="row">
              <div class="col-sm-6 wow fadeInLeft">
                <div class="zigzagPic zigzagPicWhatsappInner">
                  <img src="/images/review3.jpeg" alt="trusted-matchmaking" />
                </div>
              </div>
              <div class="col-sm-6">
                <div class="zigzagContent zigzagContentInner">
                  <h3>Trustworthy Matchmaking Platform</h3>
                  <ul>
                    <li><span>Verified profiles to ensure real and genuine connections.</span></li>
                    <li><span>Strict privacy settings so you control who sees your details.</span></li>
                    <li><span>Receive instant alerts when someone shows interest in you.</span></li>
                    <li><span>Shortlist and connect with profiles you're interested in.</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="zigzagSecPanel zigzagSecLayer">
          <div class="container">
            <div class="row">
              <div class="col-sm-6 wow fadeInRight">
                <div class="zigzagPic zigzagPicWhatsappInner">
                  <img src="/images/b3.jpg" alt="interactive-features" />
                </div>
              </div>
              <div class="col-sm-6">
                <div class="zigzagContent zigzagContentInner">
                  <h3>Interactive Features to Boost Your Search</h3>
                  <ul>
                    <li><span>Receive daily match suggestions based on your interests.</span></li>
                    <li><span>Use advanced filters to narrow down your ideal match.</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="zigzagSecPanel zigzagSecLayer">
          <div class="container">
            <div class="row">
              <div class="col-sm-6 wow fadeInLeft">
                <div class="zigzagPic zigzagPicWhatsappInner">
                  <img src="/images/b5.jpg" alt="profile-alerts" />
                </div>
              </div>
              <div class="col-sm-6">
                <div class="zigzagContent zigzagContentInner">
                  <h3>Stay Notified with Match Alerts</h3>
                  <ul>
                    <li><span>Get notified when someone likes or messages you.</span></li>
                    <li><span>Be the first to know when new profiles match your preferences.</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="zigzagSecPanel zigzagSecLayer">
          <div class="container">
            <div class="row">
              <div class="col-sm-6 wow fadeInRight">
                <div class="zigzagPic zigzagPicWhatsappInner">
                  <img src="/images/b12.jpg" alt="match-success-stories" />
                </div>
              </div>
              <div class="col-sm-6">
                <div class="zigzagContent zigzagContentInner">
                  <h3>Track Your Journey to Marriage</h3>
                  <ul>
                    <li><span>Keep tabs on your interests, conversations, and matches.</span></li>
                    <li><span>Measure engagement to know which profiles align best with your preferences.</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="zigzagSecPanel whywaliner">
          <div class="container">
            <div class="heading wow fadeInUp">
              <h2>Why Choose Life Partner?</h2>
              <p>We blend technology with tradition to help you meet your ideal match—securely, smartly, and sincerely.</p>
            </div>
            <div class="whywalinerBoxes">
              <div class="row justify-content-center">
                <div class="col-md-4 col-sm-6 col-12 wow fadeInLeft">
                  <div class="zigzagContent">
                    <h3>Match with Confidence</h3>
                    <p>All profiles go through a verification process to ensure trust and authenticity in every interaction.</p>
                  </div>
                </div>
                <div class="col-md-4 col-sm-6 col-12 wow fadeInUp">
                  <div class="zigzagContent">
                    <h3>Smart & Personalized Matches</h3>
                    <p>Receive match suggestions that are aligned with your preferences, background, and goals.</p>
                  </div>
                </div>
                <div class="col-md-4 col-sm-6 col-12 wow fadeInRight">
                  <div class="zigzagContent">
                    <h3>Community & Culture Focused</h3>
                    <p>Find matches within your community, religion, or language preferences using our detailed filters.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="zigzagSecPanel featuresSec">
          <div class="container">
            <div class="heading wow fadeInUp">
              <h2>Power-packed Features</h2>
              <p>Our platform is designed to help you find your life partner with ease, featuring intelligent tools and a seamless experience.</p>
            </div>
            <div class="whywalinerBoxes featuresBoxes">
              <div class="row">
                <div class="col-md-4 col-sm-6 col-12 wow fadeInUp">
                  <div class="card text-center">
                    <span class="icon"><i class="fa fa-user-plus" aria-hidden="true"></i></span>
                    <div class="card-body">
                      <h5 class="card-title">Easy Profile Creation</h5>
                      <p class="card-text">Create a detailed profile with your preferences and interests to find the most compatible matches.</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-4 col-sm-6 col-12 wow fadeInUp">
                  <div class="card text-center">
                    <span class="icon"><i class="fa fa-search" aria-hidden="true"></i></span>
                    <div class="card-body">
                      <h5 class="card-title">Advanced Match Filters</h5>
                      <p class="card-text">Use filters based on religion, caste, profession, and more to narrow down your ideal partner.</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-4 col-sm-6 col-12 wow fadeInUp">
                  <div class="card text-center">
                    <span class="icon"><i class="fa fa-heart" aria-hidden="true"></i></span>
                    <div class="card-body">
                      <h5 class="card-title">Daily Match Suggestions</h5>
                      <p class="card-text">Get handpicked match recommendations daily based on your profile and preferences.</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-4 col-sm-6 col-12 wow fadeInUp">
                  <div class="card text-center">
                    <span class="icon"><i class="fa fa-comments" aria-hidden="true"></i></span>
                    <div class="card-body">
                      <h5 class="card-title">Secure Messaging</h5>
                      <p class="card-text">Connect with your matches through our secure chat system to get to know them better.</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-4 col-sm-6 col-12 wow fadeInUp">
                  <div class="card text-center">
                    <span class="icon"><i class="fa fa-star" aria-hidden="true"></i></span>
                    <div class="card-body">
                      <h5 class="card-title">Verified Profiles</h5>
                      <p class="card-text">We verify user profiles to ensure authenticity and enhance your trust and experience.</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-4 col-sm-6 col-12 wow fadeInUp">
                  <div class="card text-center">
                    <span class="icon"><i class="fa fa-shield" aria-hidden="true"></i></span>
                    <div class="card-body">
                      <h5 class="card-title">Privacy & Safety</h5>
                      <p class="card-text">Your personal information is protected, and you control who sees your details and photos.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Review section start */}
      <section>
        <div className="row reviewdiv">
          <div className="mgb-40 padb-30 auto-invert line-b-4 align-center">
            <h1
              className="font-cond-b fg-text-d lts-md fs-300 fs-300-xs no-mg reviewtitle"

            >
              Read Customer Reviews
            </h1>
          </div>
          <ul className="hash-list cols-3 cols-1-xs pad-30-all align-center text-sm reviewcard">
            <li>
              <img
                src="/images/review1.jpg"
                className="wpx-100 img-round mgb-20 reviewimage"
                title=""
                alt=""
                data-edit="false"
                data-editor="field"
                data-field="src[Image Path]; title[Image Title]; alt[Image Alternate Text]"
              />
              <p className="fs-110 font-cond-l" >
                " It was a very good experience for me. We matched on Shadi.com
                and hit it off with first meeting itself. The compatibility with
                the partner finding the like-minded
                matches is crucial.
              </p>
              <h5
                className="font-cond mgb-5 fg-text-d fs-130"

              >
                Prerna and Neraj
              </h5>
              <small
                className="font-cond case-u lts-sm fs-80 fg-text-l"

              >
                Business Woman - New York
              </small>
            </li>
            <li>
              <img
                src="/images/review2.jpeg"
                className="wpx-100 img-round mgb-20"
                title=""
                alt=""
                data-edit="false"
                data-editor="field"
                data-field="src[Image Path]; title[Image Title]; alt[Image Alternate Text]"
              />
              <p className="fs-110 font-cond-l" >
                " I actually lost hope of all matrimonial sites after so many
                fake profiles and people only looking for hookups but then i met
                Shubham and he was all what i looked for. Thank you. "
              </p>
              <h5
                className="font-cond mgb-5 fg-text-d fs-130"

              >
                Shreya and Subham
              </h5>
              <small
                className="font-cond case-u lts-sm fs-80 fg-text-l"

              >
                Recording Artist - Los Angeles
              </small>
            </li>
            <li>
              <img
                src="/images/review3.jpeg"
                className="wpx-100 img-round mgb-20"
                title=""
                alt=""
                data-edit="false"
                data-editor="field"
                data-field="src[Image Path]; title[Image Title]; alt[Image Alternate Text]"
              />
              <p className="fs-110 font-cond-l" >
                " We met through shaadi.com an it took a long time to say a Yes
                ,in between there was a No as well but we were estine to be
                together an now I feel I am the luckiest person to have him . "
              </p>
              <h5
                className="font-cond mgb-5 fg-text-d fs-130"

              >
                Jitesh and Rashmi
              </h5>
              <small
                className="font-cond case-u lts-sm fs-80 fg-text-l"

              >
                Fund Manager - Chicago
              </small>
            </li>
          </ul>
        </div>
      </section>

      {/* Review section End */}

    </>
  );
}
export default Home;
