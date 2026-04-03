import {
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
  Autoplay,
} from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

export default () => {
  let arr = [
    <img
      src="https://i.imgur.com/KeqG6r4.jpeg"
      className="rounded-3xl"
      alt=""
    />,
    <img
      src="https://i.imgur.com/UsFIvYs.jpeg"
      className="rounded-3xl"
      alt=""
    />,
    <img
      src="https://i.imgur.com/eGOUveI.jpeg"
      className="rounded-3xl"
      alt=""
    />,
    <img
      src="https://i.imgur.com/axsyGpD.jpeg"
      className="rounded-3xl"
      alt=""
    />,
    <img
      src="https://i.imgur.com/Y54Bt8J.jpeg"
      className="rounded-3xl"
      alt=""
    />,
    <img
      src="https://i.imgur.com/KeqG6r4.jpeg"
      className="rounded-3xl"
      alt=""
    />,
    <img
      src="https://i.imgur.com/UsFIvYs.jpeg"
      className="rounded-3xl"
      alt=""
    />,
    <img
      src="https://i.imgur.com/eGOUveI.jpeg"
      className="rounded-3xl"
      alt=""
    />,
    <img
      src="https://i.imgur.com/axsyGpD.jpeg"
      className="rounded-3xl"
      alt=""
    />,
    <img
      src="https://i.imgur.com/Y54Bt8J.jpeg"
      className="rounded-3xl"
      alt=""
    />,
    <img
      src="https://i.imgur.com/KeqG6r4.jpeg"
      className="rounded-3xl"
      alt=""
    />,
    <img
      src="https://i.imgur.com/UsFIvYs.jpeg"
      className="rounded-3xl"
      alt=""
    />,
    <img
      src="https://i.imgur.com/eGOUveI.jpeg"
      className="rounded-3xl"
      alt=""
    />,
    <img
      src="https://i.imgur.com/axsyGpD.jpeg"
      className="rounded-3xl"
      alt=""
    />,
    <img
      src="https://i.imgur.com/Y54Bt8J.jpeg"
      className="rounded-3xl"
      alt=""
    />,
  ];
  return (
    
    <div className="relative -z-10">
      <h2 className="text-4xl font-bold text-center mt-10">NEW COLLECTIONS !</h2>

        <Swiper
      modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
      spaceBetween={50}
      slidesPerView={4}
      className="mt-10"
      autoplay={{
        delay: 1000,
      }}
      onSwiper={(swiper) => console.log(swiper)}
      onSlideChange={() => console.log("slide change")}
    >
        
      {arr.map((item) => (
        <SwiperSlide>{item}</SwiperSlide>
      ))}
    </Swiper>
    </div>
  );
};
