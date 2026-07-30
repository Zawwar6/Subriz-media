import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { FiStar } from "react-icons/fi";
import { testimonials } from "../utils/content";
import "swiper/css";
import "swiper/css/pagination";

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-white px-6 py-28 sm:px-8 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.3em] text-black/40">
            Client Testimonials
          </span>
          <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Trusted by ambitious brands.
          </h2>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{ clickable: true, el: ".testimonial-pagination" }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
          className="!pb-16"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.name}>
              <div className="glass relative flex h-full flex-col rounded-[24px] border border-black/5 bg-white/70 p-8 shadow-sm">
                <span className="font-display text-6xl leading-none text-[#FFD400]">"</span>
                <p className="-mt-4 flex-1 text-black/70">{t.quote}</p>
                <div className="mt-6 flex items-center gap-1 text-[#FFD400]">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <FiStar key={i} fill="#FFD400" />
                  ))}
                </div>
                <div className="mt-4 border-t border-black/5 pt-4">
                  <p className="font-display font-semibold">{t.name}</p>
                  <p className="text-sm text-black/50">{t.role}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="testimonial-pagination mt-2 flex justify-center gap-2" />
      </div>
    </section>
  );
}
