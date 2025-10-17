(function ($) {
	"use strict";

	// menu
	$(".siteBar-btn").click(function (event) {
		event.preventDefault();
		$(this).toggleClass("active");
		$(".mobile-menu").toggleClass("siteBar");
		$("body").toggleClass("overflow-hidden");
	});

	var swiper = new Swiper(".reviewSwiper", {
		loop: true,
		centeredSlides: true,
		slidesPerView: 2,
		spaceBetween: 10,
		autoplay: {
			delay: 1500,
			disableOnInteraction: false,
			reverseDirection: false,
		},
		allowTouchMove: true,
		freeMode: true,
		speed: 3000,
		// Default (mobile-first)
		direction: "horizontal",

		// Breakpoints
		breakpoints: {
			768: {
				// 768px and up
				direction: "vertical",
				spaceBetween: 0,
				slidesPerView: 1.9,
			},
			992: {
				// 768px and up
				direction: "vertical",
				spaceBetween: 0,
				slidesPerView: 2.5,
			},
			1200: {
				// 768px and up
				direction: "vertical",
				spaceBetween: 0,
				slidesPerView: 2.2,
			},
			1441: {
				// 768px and up
				direction: "vertical",
				spaceBetween: 0,
				slidesPerView: 2.5,
			},
			1550: {
				// 768px and up
				direction: "vertical",
				spaceBetween: 0,
				slidesPerView: 2.4,
			},
			1650: {
				// 768px and up
				direction: "vertical",
				spaceBetween: 0,
				slidesPerView: 2,
			},
		},
	});

	var swiper = new Swiper(".reviewSwiperReverce", {
		loop: true,
		centeredSlides: true,
		slidesPerView: 3,
		spaceBetween: 10,
		autoplay: {
			delay: 1500,
			disableOnInteraction: false,
			reverseDirection: true,
		},
		allowTouchMove: true,
		freeMode: true,
		speed: 3000,
		// Default (mobile-first)
		direction: "horizontal",

		// Breakpoints
		breakpoints: {
			768: {
				// 768px and up
				direction: "vertical",
				spaceBetween: 0,
				slidesPerView: 1.9,
			},
			992: {
				// 768px and up
				direction: "vertical",
				spaceBetween: 0,
				slidesPerView: 2.5,
			},
			1200: {
				// 768px and up
				direction: "vertical",
				spaceBetween: 0,
				slidesPerView: 2.2,
			},
			1441: {
				// 768px and up
				direction: "vertical",
				spaceBetween: 0,
				slidesPerView: 2.5,
			},
			1500: {
				// 768px and up
				direction: "vertical",
				spaceBetween: 0,
				slidesPerView: 2.5,
			},
			1550: {
				// 768px and up
				direction: "vertical",
				spaceBetween: 0,
				slidesPerView: 2.4,
			},
			1650: {
				// 768px and up
				direction: "vertical",
				spaceBetween: 0,
				slidesPerView: 2,
			},
		},
	});



	// Page Animation
	AOS.init({
		mirror: true,
		duration: 1500,
		initClassName: "aos-init",
		once: true,
	});

	// data-aos="fade-up"
	// data-aos-delay="300"
})(jQuery);
