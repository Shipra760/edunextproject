"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export default function Testimonial() {

    // 🔥 original slides (same data)
    const slides = [
        {
            img: "https://edunext-main-storage-cf.edunexttechnologies.com/gdgrorkee/school___static/1769768056037_Mrs_Meghna_Sharma_Mother_of_Vatshal_Kaushik_Nursery_B.jpg",
            text: "Good afternoon. I am a parent of Vatsal Kaushik...",
            name: "Mrs Meghna Sharma",
            desc: "Mother of Vatshal Kaushik, Nursery B",
            id: 2,
        },
        {
            img: "https://edunext-main-storage-cf.edunexttechnologies.com/gdgrorkee/school___static/1769768154034_Mrs_Shivani_Lakra_Mother_of_Shambhavi_Nursery_A.jpg",
            text: "Last year, I enrolled my daughter in the nursery class...",
            name: "Mrs Shivani Lakra",
            desc: "Mother of Shambhavi, Nursery A",
            id: 1,
        },
    ];

    // 🔥 IMPORTANT (infinite loop fix)
    const loopSlides = [...slides, ...slides, ...slides, ...slides];

    return (
        <section className="testi-sec py-4 lg:py-5">
            <div className="container mx-auto">

                <div className="section-header">
                    <div className="section-tag">TESTIMONIALS</div>
                    <h2 className="section-title">Voices of Our Community</h2>
                </div>

                <Swiper
                    modules={[Autoplay]}
                    slidesPerView={2}
                    spaceBetween={20}
                    loop={false}
                    speed={700}
                    // autoplay={{
                    //     delay: 2500,
                    //     disableOnInteraction: false,
                    // }}
                    breakpoints={{
                        320: { slidesPerView: 1 },
                        768: { slidesPerView: 1 },
                        1024: { slidesPerView: 2 },
                    }}
                    className="testi-slider mb-3"
                >
                    {loopSlides.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className="testi-card bg-white rounded-3 shadow-sm px-4 lg:px-5 py-4 my-5">
                                <div className="grid grid-cols-12 items-center gap-3 relative">

                                    <div className="col-span-4">
                                        <img src={item.img} alt="Best School in Roorkee" className="testi-img" />
                                    </div>

                                    <div className="col-span-8">
                                        <p className="mb-0 fw-medium">{item.text}</p>

                                        <a href={`testimonial-details.php?id=${item.id}`} className="readmore">
                                            Read More <i className="fa fa-angle-right"></i>
                                        </a>

                                        <h6 className="mb-0 mt-3 testi-title">{item.name}</h6>
                                        <p className="mb-0 small fw-medium">{item.desc}</p>

                                        <img
                                            src="https://resources.edunexttechnologies.com/web-data/gdg-roorkee/img/testi-quote.svg"
                                            alt="quote"
                                            className="testi-quote"
                                        />
                                    </div>

                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div className="text-center">
                    <a href="testimonials.php" className="btn btn-gold">
                        <span className="fw-semibold">View All</span>
                    </a>
                </div>

            </div>
        </section>
    );
}