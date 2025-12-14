import { Swiper, SwiperSlide } from "swiper/react";

import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";


import "./hero.css";

function Hero() {
  return (
    <section className="hero-section">
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{ delay: 4000 }}
        loop
        className="hero-items"
      >
        <SwiperSlide>
          <div
            className="single-hero-items set-bg"
            style={{ backgroundImage: "url(/hero-1.jpg)" }}
          >
            <div className="container">
              <div className="row">
                <div className="col-lg-5">
                  <span>Bag, kids</span>
                  <h1>Black Friday</h1>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                    sed do eiusmod tempor incididunt.
                  </p>
                  <button
                    className="primary-btn"
                    onClick={() => {
                        const target = document.getElementById("product-section");
                        const y =
                        target.getBoundingClientRect().top +
                        window.pageYOffset -
                        - 550; // 👈 chỉnh ở đây

                        window.scrollTo({
                        top: y,
                        behavior: "smooth",
                        });
                    }}
                    >
                    Shop Now
                    </button>
                </div>
              </div>
              <div className="off-card">
                <h2>
                  Sale <span>50%</span>
                </h2>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div
            className="single-hero-items set-bg"
            style={{ backgroundImage: "url(/hero-2.jpg)" }}
          >
            <div className="container">
              <div className="row">
                <div className="col-lg-5">
                  <span className="TEN">Bag, kids</span>
                  <h1>Black Friday</h1>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                    sed do eiusmod tempor incididunt.
                  </p>
                  <button
                    className="primary-btn"
                    onClick={() => {
                        const target = document.getElementById("product-section");
                        const y =
                        target.getBoundingClientRect().top +
                        window.pageYOffset -
                        - 550; // 👈 chỉnh ở đây

                        window.scrollTo({
                        top: y,
                        behavior: "smooth",
                        });
                    }}
                    >
                    Shop Now
                    </button>


                </div>
              </div>
              <div className="off-card">
                <h2>
                  Sale <span>50%</span>
                </h2>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>
  );
}

export default Hero;
