"use client";

import React from "react";

export default function Footer() {
    return (
        <>
            <footer className="footer-section lg:px-5 lg:pt-5 relative">

                <img
                    src="https://resources.edunexttechnologies.com/web-data/gdg-roorkee/img/svg-bird-foot.svg"
                    className="bird-footer-img hidden! md:block!"
                    alt="Best School in Roorkee"
                />

                <div className="container mx-auto px-3 md:px-0">
                    <div className="grid grid-cols-12 gap-4">

                        {/* LEFT */}
                        <div className="col-span-12 md:col-span-5">
                            <a href="./">
                                <img
                                    className="img-fluid mb-6 lg:mb-0 my-3 lg:my-0"
                                    src="https://resources.edunexttechnologies.com/web-data/gdg-roorkee/img/prime-footer.svg"
                                    alt="Best School in Roorkee"
                                />
                            </a>

                            <p className="footer-line"></p>

                            <span className="fw-medium mt-3 mt-lg-0 text-start logo-text">
                                Our motto, “Higher, Stronger, Brighter,” reflects our belief in excellence at every level.
                            </span>

                            <div className="social-icons flex items-center gap-2 lg:my-3 mb-3 lg:mb-0 mt-3 md:mt-0">
                                <a href="#" className="fb"><i className="fa-brands fa-facebook-f"></i></a>
                                <a href="#" className="insta"><i className="fa-brands fa-instagram"></i></a>
                                <a href="#" className="link"><i className="fa-brands fa-linkedin-in"></i></a>
                                <a href="#" className="twit"><i className="fa-brands fa-x-twitter"></i></a>
                            </div>
                        </div>

                        {/* ABOUT */}
                        <div className="col-span-6 md:col-span-2">
                            <h4 className="fs-6 text-white fw-medium border-head mt-3 lg:mt-0">About GDGS</h4>
                            <ul className="list-unstyled about-footer">
                                <li><a href="#">Our Founder</a></li>
                                <li><a href="#">Mission And Vision</a></li>
                                <li><a href="#">Chairman’s Message</a></li>
                                <li><a href="#">Principal’s Desk</a></li>
                                <li><a href="#">Faculty</a></li>
                            </ul>
                        </div>

                        {/* ACADEMICS */}
                        <div className="col-span-6 md:col-span-2">
                            <h4 className="border-head fw-medium text-white fs-6 mt-3 lg:mt-0">Academics</h4>
                            <ul className="p-0 about-footer">
                                <li><a href="#">Fee Structure</a></li>
                                <li><a href="#">Co-Scholastic</a></li>
                                <li><a href="#">Learning Environment</a></li>
                                <li><a href="#">Methodology</a></li>
                                <li><a href="#">Technology Integration</a></li>
                            </ul>
                        </div>

                        {/* CONTACT */}
                        <div className="col-span-12 md:col-span-3">
                            <h4 className="border-head fw-medium text-white fs-6 mt-3 lg:mt-0">Contact Us</h4>

                            <ul className="p-0">
                                <li>
                                    <a href="mailto:info@gdgoenkaroorkee.com">
                                        <i className="fa-regular fa-envelope pe-1 pe-md-2"></i>
                                        info@gdgoenkaroorkee.com
                                    </a>
                                </li>

                                <li>
                                    <a target="_blank" href="telto:+91-9520938222"><img src="https://resources.edunexttechnologies.com/web-data/gdg-roorkee/img/location.svg" width="18" alt="Best School in Roorkee" /> +91-9520938222 </a>
                                </li>

                                <li className="mt-2">
                                    <a target="_blank" href="https://maps.app.goo.gl/jDBmPcSsRECL8VeU6" class="flex mt-1 mt-md-0 mb-2 mb-md-0 add"><div class="me-1"><img src="https://resources.edunexttechnologies.com/web-data/gdg-roorkee/img/location-latest.svg" width="40" alt="Best School in Roorkee" /></div><div>GD Goenka School, Haridwar Highway, Belda Tehsil Roorkee, District Haridwar (Uttrakhand) - 247667</div></a>
                                   
                                </li>
                            </ul>
                        </div>

                    </div>

                    {/* BOTTOM */}
                    <div className="grid grid-cols-12">
                        <div className="col-span-12">
                            <hr className="mx-5" />
                            <div className="text-center text-light small">
                                © Copyright 2026{" "}
                                <span className="text-white fw-semibold">
                                    GD Goenka School, Roorkee
                                </span>
                            </div>
                        </div>
                    </div>

                </div>
            </footer>
        </>
    );
}