"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

export default function UpcomingEvents() {
    return (
        <section className="py-4 md:py-5 ue-sec">
            <div className="container mx-auto">
                <div className="section-header">
                    <div className="section-tag">UPCOMING EVENTS</div>
                    <h2 className="section-title">What’s Happening at Our School</h2>
                </div>

                <Swiper
                    modules={[Autoplay]}
                    spaceBetween={20}
                    slidesPerView={3}
                    loop={true}
                    loopAdditionalSlides={10}   // 🔥 extra cloning
                     speed={600}
                    autoplay={{ delay: 0 }}

                    breakpoints={{
                        320: { slidesPerView: 1 },
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    className="ue-slider"
                >

                    <SwiperSlide>
                        <div className="ue-card my-4">
                            <img
                                src="https://edunext-main-storage-cf.edunexttechnologies.com/gdgrorkee/school___static/1769775366819_Copy_of_IMG_3907.jpg"
                                alt="Best School in Roorkee"
                                className="object-cover rounded-1 w-full"
                                style={{ aspectRatio: "12/9" }}
                            />
                            <div className="card-body">
                                <span className="badge-primary">Events</span>
                                <h6 className="body-title">GD Goenka School, Roorkee</h6>
                                <p className="body-text mb-1 mt-auto">
                                    Education is the foundation of a brighter future...
                                </p>
                                <a href="#" className="btn btn-gold">
                                    <span>Know More</span>
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>


                    <SwiperSlide>
                        <div className="ue-card my-4">
                            <img
                                src="https://edunext-main-storage-cf.edunexttechnologies.com/gdgrorkee/school___static/1769775301104_Republic_day_CELEBRATION_5.jpeg"
                                alt="Best School in Roorkee"
                                className="object-cover rounded-1 w-full"
                                style={{ aspectRatio: "12/9" }}
                            />
                            <div className="card-body">
                                <span className="badge-primary">Celebrations</span>
                                <h6 className="body-title">GD Goenka School, Roorkee</h6>
                                <p className="body-text mb-1 mt-auto">
                                    Education is the foundation of a brighter future...
                                </p>
                                <a href="#" className="btn btn-gold">
                                    <span>Know More</span>
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>

                    {/* Slide 3 */}
                    <SwiperSlide>
                        <div className="ue-card my-4">
                            <img
                                src="https://edunext-main-storage-cf.edunexttechnologies.com/gdgrorkee/school___static/1769775250203_Copy_of_WhatsApp_Image_20260121_at_2.29.22_PM.jpeg"
                                alt="Best School in Roorkee"
                                className="object-cover rounded-1 w-full"
                                style={{ aspectRatio: "12/9" }}
                            />
                            <div className="card-body">
                                <span className="badge-primary">Clubs</span>
                                <h6 className="body-title">GD Goenka School, Roorkee</h6>
                                <p className="body-text mb-1 mt-auto">
                                    Education is the foundation of a brighter future...
                                </p>
                                <a href="#" className="btn btn-gold">
                                    <span>Know More</span>
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className="ue-card my-4">
                            <img
                                src="https://edunext-main-storage-cf.edunexttechnologies.com/gdgrorkee/school___static/1769775250203_Copy_of_WhatsApp_Image_20260121_at_2.29.22_PM.jpeg"
                                alt="Best School in Roorkee"
                                className="object-cover rounded-1 w-full"
                                style={{ aspectRatio: "12/9" }}
                            />
                            <div className="card-body">
                                <span className="badge-primary">Clubs</span>
                                <h6 className="body-title">GD Goenka School, Roorkee</h6>
                                <p className="body-text mb-1 mt-auto">
                                    Education is the foundation of a brighter future...
                                </p>
                                <a href="#" className="btn btn-gold">
                                    <span>Know More</span>
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>


                </Swiper>
            </div>
        </section>
    );
}