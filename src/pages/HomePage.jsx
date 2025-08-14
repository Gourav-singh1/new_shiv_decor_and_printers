// // src/components/HeroSlider.jsx
// import React, { useEffect, useState } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, EffectFade } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/effect-fade";
// import Slider from "react-slick";
// import image1 from "../assets/images/png/image 2.png";
// import image2 from "../assets/images/png/image 3.png";

// const slides = [
//   {
//     title: "Designing Interiors that Define You",
//     description: "Electric meets excitement.",
//     image: "https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg",
//   },
//   {
//     title: "Transform Your Space Elevate Your Style",
//     description: "Hybrid technology redefined.",
//     image:
//       "https://media.istockphoto.com/id/486863284/photo/beautiful-modern-house-with-garden.jpg?s=1024x1024&w=is&k=20&c=N6lRJ3kwxnLOK40-luoHeYlI3Xdr50-u7jaFF-pZZSI=",
//   },
//   //   {
//   //     title: "Drive Into Tomorrow",
//   //     description: "Futuristic comfort & control.",
//   //     image: "https://media.istockphoto.com/id/1357155170/photo/3d-render-of-luxury-hotel-lobby-and-reception.jpg?s=2048x2048&w=is&k=20&c=3KpiNlBfRgOnYcqI7oXP8t-oRig3PgKmWiMttbi_5kA=",
//   //   },
// ];
// const HomePage = () => {
//   const Images= [image1,image2]
//   const [nav1, setNav1] = useState();
//   const [nav2, setNav2] = useState();
//   const onSlideChangeStart = () => {
//     const activeSlide = document.querySelector(".swiper-slide-active .img");
//     if (!activeSlide) return;

//     const transitionDiv = document.createElement("div");
//     transitionDiv.className = "pixel-transition";

//     for (let i = 0; i < 20; i++) {
//       const cell = document.createElement("div");
//       transitionDiv.appendChild(cell);
//     }

//     activeSlide.appendChild(transitionDiv);

//     setTimeout(() => {
//       transitionDiv.remove();
//     }, 1500);
//   };

//   useEffect(() => {
//     onSlideChangeStart(); // show pixel effect on first load
//   }, []);

//   return (
//     <>
//       <div id="module" className=" mt-24">
//         <Swiper
//           modules={[Autoplay, EffectFade]}
//           effect="fade"
//           speed={1000}
//           autoplay={{
//             delay: 4000,
//             disableOnInteraction: false,
//           }}
//           onSlideChangeTransitionStart={onSlideChangeStart}
//           loop
//         >
//           {slides.map((slide, index) => (
//             <SwiperSlide key={index}>
//               <div className="content">
//                 <span className="title">{slide.title}</span>
//                 <span className="description">{slide.description}</span>
//               </div>
//               <div className="img">
//                 <img src={slide.image} alt={slide.title} loading="lazy" />
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//       {/*  PORTFOLIO  */}

//       <section className="portfolio">
//         <div className="z_index max-w-7xl mx-auto py-16">
//           <h2 className=" font-bold text-3xl text-center text-white">
//             PORTFOLIO
//           </h2>
//           <div className="pt-16">
//             <Slider asNavFor={nav2} ref={(slider1) => setNav1(slider1)}>
//               <div className="">
//                 <div className="flex justify-center">
//                   <img
//                     width={500}
//                     className="rounded-2xl"
//                     src="https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg"
//                     alt=""
//                   />
//                 </div>
//               </div>
//               <div>
//                 <div className="flex justify-center">
//                   <img className="rounded-2xl" src={image1} alt="image1" />
//                 </div>
//               </div>
//               <div>
//               <div className="flex justify-center">
//                   <img className="rounded-2xl" src={image2} alt="image1" />
//                 </div>
//               </div>
//               <div>
//                 <h3>4</h3>
//               </div>
//               <div>
//                 <h3>5</h3>
//               </div>
//               <div>
//                 <h3>6</h3>
//               </div>
//             </Slider>
//             <Slider
//               className="pt-16 px-10"
//               asNavFor={nav1}
//               ref={(slider2) => setNav2(slider2)}
//               slidesToShow={3}
//               swipeToSlide={true}
//               focusOnSelect={true}
//               autoplay={true}
//               speed={2000}
//               autoplaySpeed={3000}
//             >
//         {Images.map((value)=>{
// <>
// <img src={Images.value} alt="" />
// </>
//         })}

//             </Slider>
//           </div>
//         </div>
//         <div className="overLay"></div>
//       </section>
//     </>
//   );
// };

// export default HomePage;

// src/components/HeroPortfolio.jsx
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import Slider from "react-slick";
import toast, { Toaster } from "react-hot-toast";

import "swiper/css";
import "swiper/css/effect-fade";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import image1 from "../assets/images/png/image 2.png";
import image2 from "../assets/images/png/image 3.png";
import vikash from "../assets/images/png/vikash.png";
import image3 from "../assets/images/png/pexels-siddanth-sawant-178759136-33259511.jpg";
import image4 from "../assets/images/png/WhatsApp Image 2025-08-06 at 09.57.32_2c1b8e2d 1.png";
import image5 from "../assets/images/png/Pvc_design.jpg";
import ACP from "../assets/images/png/ACP.jpg";
import wallpaper from "../assets/images/png/wallpaper.jpg";
import OIP from "../assets/images/png/OIP.jpeg";
import pvc from "../assets/images/png/pvc.jpg";
import False_Selling from "../assets/images/png/False_Selling.jpg";
import Aluminium from "../assets/images/png/Aluminium.jpeg";
import tafan_glass_door from "../assets/images/png/tafan_glass_door.jpg";
import heroSection_image1 from "../assets/images/png/heroSection_image1.png";
import heroSection_image2 from "../assets/images/png/heroSection_image2.jpg";

// Hero slides
const heroSlides = [
  {
    title: "Designing Interiors that Define You",
    description: "Electric meets excitement.",
    image: heroSection_image1,
  },
  {
    title: "Transform Your Space, Elevate Your Style",
    description: "Hybrid technology redefined.",
    image: heroSection_image2,
  },
];

const HomePage = () => {
  const [nav1, setNav1] = useState();
  const [nav2, setNav2] = useState();
  const portfolioImages = [image1, image2, image3, image4, image5];

  // Pixel transition effect for hero slider
  const pixelEffect = () => {
    const activeSlide = document.querySelector(
      ".swiper-slide-active .hero-img"
    );
    if (!activeSlide) return;

    const transitionDiv = document.createElement("div");
    transitionDiv.className =
      "pixel-transition absolute inset-0 grid grid-cols-5 grid-rows-4 z-10";

    for (let i = 0; i < 20; i++) {
      const cell = document.createElement("div");
      cell.className = "bg-black opacity-30 animate-fade-out";
      transitionDiv.appendChild(cell);
    }

    activeSlide.appendChild(transitionDiv);
    setTimeout(() => transitionDiv.remove(), 1200);
  };

  useEffect(() => {
    pixelEffect();
  }, []);

  // ''''''''''''''''''''''

  const onSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    formData.append("access_key", "ade2252f-8b92-4fc7-be6e-5b0725601ef8");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    toast.loading("Sending message...");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: json,
      });

      const data = await res.json();
      toast.dismiss();

      if (data.success) {
        toast.success("✅ Message sent successfully!");
        event.target.reset();
      } else {
        toast.error("❌ Something went wrong. Try again!");
      }
    } catch (error) {
      toast.dismiss();
      toast.error("🚨 Network error. Please try again later.");
    }
  };

  return (
    <>
      {/* HERO SECTION */}
      <section className="mt-24   relative" id="module">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          speed={1000}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          onSlideChangeTransitionStart={pixelEffect}
          loop
          className="h-[500px] relative"
        >
          {heroSlides.map((slide, i) => (
            <SwiperSlide key={i} className="relative">
              <div className="absolute inset-0 bg-black/50 z-10 flex flex-col justify-center items-center text-center text-white px-6">
                <h2 className="text-4xl font-bold">{slide.title}</h2>
                <p className="mt-4 text-lg">{slide.description}</p>
              </div>
              <div className="hero-img h-full w-full">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* PORTFOLIO SECTION */}
      <section className="portfolio relative py-16 bg-gray-900" id="portfolio">
        <div className="max-w-7xl mx-auto text-white z-10 relative">
          <h2 className="font-bold text-3xl text-center">PORTFOLIO</h2>

          <div className="pt-12 px-[12px] ">
            {/* Main Image Slider */}
            <Slider asNavFor={nav2} ref={setNav1} arrows={false}>
              {portfolioImages.map((img, i) => (
                <div key={i}>
                  <div className="flex justify-center">
                    <img
                      src={img}
                      alt={`Portfolio ${i + 1}`}
                      className="rounded-2xl w-[500px] h-[300px] object-cover shadow-lg"
                    />
                  </div>
                </div>
              ))}
            </Slider>

            {/* Thumbnail Slider */}
            <Slider
              asNavFor={nav1}
              ref={setNav2}
              slidesToShow={4}
              swipeToSlide
              focusOnSelect
              autoplay={true}
              infinite={true}
              arrows={false}
              speed={1000}
              autoplaySpeed={2000}
              className="pt-10"
            >
              {portfolioImages.map((img, i) => (
                <div key={i} className="px-2">
                  <img
                    src={img}
                    alt={`Thumbnail ${i + 1}`}
                    className="rounded-lg w-full h-[60px] md:h-[150px] object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </Slider>
          </div>
        </div>
        <div className="overLay"></div>
      </section>

      {/* about us  */}

      <section id="about">
        <div className="max-w-7xl mx-auto px-[12px] py-14">
          <div className="md:flex flex-row">
            <div className="md:w-2/5">
              <h2 className=" text-md md:text-xl font-semibold text-gray-700">
                {" "}
                <span className="h-1 w-14 bg-gray-700 inline-block pl-6"></span>{" "}
                ABOUT NEW SHIV DECKOR AND PRINTERS
              </h2>
              <h4 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-black pt-6">
                Personalised Approach With a Focus on Functionality
              </h4>
            </div>
            <div className="md:w-3/5">
              <p className="text-sm md:text-lg font-normal pt-8 md:pt-0 md:pl-6">
                Ibrar Interior Craft is a leading company in the field of
                interior design, offering a wide range of services to enhance
                and transform spaces. With a passion for creativity and a
                commitment to excellence, we specialize in creating stunning and
                functional interiors that reflect the unique style and
                preferences of our clients. Our team of skilled professionals
                brings together expertise in interior design and craftsmanship,
                ensuring that every project is executed with precision and
                attention to detail. Whether it's residential, commercial, or
                hospitality spaces, we have the knowledge and experience to
                handle projects of any scale and complexity. In addition to
                interior design, we offer a range of specialized services to
                further enhance spaces. Our expertise in false ceiling
                installations brings a touch of elegance and sophistication to
                any room. We also excel in creating bespoke furniture pieces
                that are not only visually appealing but also functional and
                durable. Our proficiency extends to glass sliding, aluminum
                sliding, tafan glass doors, wallpaper installations, and steel
                railings, where we combine aesthetics with practicality to
                elevate the overall design. Choose Ibrar Interior Craft for all
                your interior design needs, and let us bring your vision to life
                with style, functionality, and impeccable craftsmanship.
              </p>
            </div>
          </div>

          <div className="md:flex justify-center items-center flex-row pt-20">
            <div className="md:w-2/5">
              <img className="rounded-3xl" src={vikash} alt="vikash" />
            </div>
            <div className="md:w-2/5 pt-6 md:pt-0">
              <h2 className="text-4xl font-bold text-black">Mr. Vikash Mehda</h2>
              <h4 className="pl-2 text-lg font-normal text-gray-700 py-2">
                Founder
              </h4>
              <p className="text-sm md:text-lg font-normal">
                Vikash, the visionary behind Ibrar Interior Craft, is a seasoned
                interior designer with a deep appreciation for aesthetics and a
                keen eye for detail. With years of experience in the industry,
                Aman has honed a unique design approach that seamlessly merges
                contemporary trends with timeless elegance. His dedication to
                understanding client needs and translating them into captivating
                designs has earned him a reputation for excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR SERVICES */}

      <section className="bg-gray-700" id="services">
        <div className="max-w-7xl mx-auto px-[12px] py-14">
          <h2 className="text-5xl text-white font-bold text-center">
            OUR SERVICES
          </h2>
          <div className="row items-center justify-center pt-16 flex-col-reverse flex_row ">
            <div className=" w-full sm:w-8/12 md:w-5/12">
              <div className="bg-white p-4">
                <h2 className="text-3xl font-bold text-black">ACP</h2>
                <span className="h-1 w-28 bg-gray-700 inline-block pl-6"></span>
                <p className=" sm:text-lg font-normal">
                  ACP sheets are lightweight, strong, and weather-resistant
                  materials used for building facades, signage, and interiors.
                  They offer a sleek, modern finish, come in various colors and
                  textures, and provide long-lasting durability with minimal
                  maintenance.
                </p>
              </div>
            </div>
            <div className="w-full sm:w-8/12 md:w-4/12">
              <img className="w-full imageCover" src={ACP} alt="ACP" />
            </div>
          </div>
          <div className="row items-center justify-center pt-16">
            <div className=" w-full sm:w-8/12 md:w-4/12">
              <img className="w-full imageCover" src={pvc} alt="pvc" />
            </div>
            <div className=" w-full sm:w-8/12 md:w-5/12">
              <div className="bg-white p-4">
                <h2 className="text-3xl font-bold text-black">Pvc</h2>
                <span className="h-1 w-28 bg-gray-700 inline-block pl-6"></span>
                <p className="sm:text-lg font-normal">
                  PVC sheets are durable, lightweight, and water-resistant
                  materials used in furniture, wall panels, and signage. They
                  are easy to clean, cost-effective, and available in various
                  colors and finishes.
                </p>
              </div>
            </div>
          </div>
          <div className="row items-center justify-center pt-16 flex-col-reverse flex_row ">
            <div className=" w-full sm:w-8/12 md:w-5/12">
              <div className="bg-white p-4">
                <h2 className="text-3xl font-bold text-black">False Selling </h2>
                <span className="h-1 w-28 bg-gray-700 inline-block pl-6"></span>
                <p className=" sm:text-lg font-normal">
                False selling is the act of misleading customers by giving incorrect or deceptive information about a product or service to increase sales, which can harm trust, reputation, and legal compliance.

                </p>
              </div>
            </div>
            <div className="w-full sm:w-8/12 md:w-4/12">
              <img className="w-full imageCover" src={False_Selling} alt="False_Selling" />
            </div>
          </div>
          <div className="row items-center justify-center pt-16">
            <div className=" w-full sm:w-8/12 md:w-4/12">
              <img className="w-full imageCover" src={OIP} alt="OIP" />
            </div>
            <div className=" w-full sm:w-8/12 md:w-5/12">
              <div className="bg-white p-4">
                <h2 className="text-3xl font-bold text-black">Furniture's</h2>
                <span className="h-1 w-28 bg-gray-700 inline-block pl-6"></span>
                <p className="sm:text-lg font-normal">
                  Furniture refers to movable objects like chairs, tables, beds,
                  and cabinets designed to support human activities, provide
                  comfort, and enhance interiors. It combines functionality with
                  style, using materials like wood, metal, or plastic to suit
                  various needs and spaces.
                </p>
              </div>
            </div>
          </div>
          <div className="row items-center justify-center pt-16 flex-col-reverse flex_row ">
            <div className=" w-full sm:w-8/12 md:w-5/12">
              <div className="bg-white p-4">
                <h2 className="text-3xl font-bold text-black">Wallpapers</h2>
                <span className="h-1 w-28 bg-gray-700 inline-block pl-6"></span>
                <p className=" sm:text-lg font-normal">
                  Wallpapers are decorative wall coverings available in various
                  colors, patterns, and textures. They enhance interior
                  aesthetics, hide imperfections, and offer a quick, stylish way
                  to personalize spaces in homes, offices, and commercial
                  settings.
                </p>
              </div>
            </div>
            <div className="w-full sm:w-8/12 md:w-4/12">
              <img
                className="w-full imageCover"
                src={wallpaper}
                alt="wallpaper"
              />
            </div>
          </div>
          <div className="row items-center justify-center pt-16">
            <div className=" w-full sm:w-8/12 md:w-4/12">
              <img
                className="w-full imageCover"
                src={Aluminium}
                alt="Aluminium"
              />
            </div>
            <div className=" w-full sm:w-8/12 md:w-5/12">
              <div className="bg-white p-4">
                <h2 className="text-3xl font-bold text-black">Aluminium</h2>
                <span className="h-1 w-28 bg-gray-700 inline-block pl-6"></span>
                <p className="sm:text-lg font-normal">
                  Aluminium is a lightweight, durable metal known for its
                  resistance to corrosion. It is widely used in construction,
                  transportation, packaging, and household items due to its
                  strength, recyclability, and versatile applications.
                </p>
              </div>
            </div>
          </div>
          <div className="row items-center justify-center pt-16 flex-col-reverse flex_row ">
            <div className=" w-full sm:w-8/12 md:w-5/12">
              <div className="bg-white p-4">
                <h2 className="text-3xl font-bold text-black">
                  Tafan Glass Door
                </h2>
                <span className="h-1 w-28 bg-gray-700 inline-block pl-6"></span>
                <p className=" sm:text-lg font-normal">
                  Toughened glass doors are strong, stylish, and safe, offering
                  resistance to impact and temperature changes. They enhance
                  modern interiors, providing a sleek look while ensuring
                  durability and easy maintenance for homes and offices.
                </p>
              </div>
            </div>
            <div className="w-full sm:w-8/12 md:w-4/12">
              <img
                className="w-full imageCover"
                src={tafan_glass_door}
                alt="tafan_glass_door"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT US */}

      {/* <section className="bg-g ay-700" id="contact">
        <div className="max-w-7xl mx-auto px-4 py-14">
          <h2 className="text-5xl text-w hite font-bold text-center mb-8">
            CONTACT US
          </h2>
          <form onSubmit={onSubmit}>
            <input type="text" name="name" placeholder="Your Name" required />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              required
            ></textarea>
            <button type="submit">Submit Form</button>
          </form>
        </div>
      </section> */}

      <section
        className="bg-gradient-to-r from-blue-100 via-white to-blue-50 py-14"
        id="contact"
      >
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">
            Contact Us
          </h2>

          <form
            onSubmit={onSubmit}
            className="bg-white p-6 rounded-xl shadow-lg space-y-4"
          >
            {/* Name */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Your Full Name"
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Mobile Number
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="e.g. +91 9876543210"
                pattern="[0-9+ ]{7,15}"
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Message
              </label>
              <textarea
                name="message"
                placeholder="Write your message here..."
                rows="5"
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
            >
              Send Message
            </button>
          </form>

          {/* Toast Container */}
          <Toaster position="top-center" reverseOrder={false} />
        </div>
      </section>
    </>
  );
};

export default HomePage;
