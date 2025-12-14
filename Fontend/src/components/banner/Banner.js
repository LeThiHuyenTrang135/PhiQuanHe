import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import ProductItem from "../mainpages/utils/productitem/ProductItem";
import "./Banner.css";

function Banner({ products }) {
  return (
    <section className="banner-section">
      <div className="banner-container">
        {/* LEFT */}
        <div className="banner-left">
<div className="banner-left">
  <div className="banner-large video-bg">
    <video
      src="/videogsinh.mp4"
      autoPlay
      muted
      loop
      playsInline
    />

  </div>
</div>


        </div>

        {/* RIGHT SLIDER */}
        <div className="banner-right">
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation
            autoplay={{
              delay: 1800,
              disableOnInteraction: false,
            }}
            spaceBetween={20}
            slidesPerView={4}
            loop
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {products.map((product) => (
              <SwiperSlide key={product._id}>
                <ProductItem product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default Banner;
