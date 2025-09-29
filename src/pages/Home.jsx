import React from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import Footer from "../components/Footer"; // Import Footer
import "./Home.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Import images directly
import TBTpic1 from "../assets/TBT-pic1.PNG";
import AneleFullGlam from "../assets/Anele-Full-Glam.PNG";
import MasterclassCorp from "../assets/Masterclass-Corp.jpg";

const Home = () => {
  const carouselImages = [TBTpic1, AneleFullGlam, MasterclassCorp];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div className="home-container">
      <div className="home">
        <section className="hero-carousel">
          <div className="hero">
            <h2>Welcome to TransformedbyT</h2>
            <p>Your Ultimate Beauty Destination</p>
            <Link to="/bookings">
              <button className="btn">Book Now</button>
            </Link>
          </div>

          {/* Flex container: carousel + caption bubble */}
          <div className="carousel-content">
            {/* Carousel */}
            <div className="carousel">
              <Slider {...settings}>
                {carouselImages.map((image, index) => (
                  <div key={index}>
                    <img
                      src={image}
                      alt={`Slide ${index + 1}`}
                      className="carousel-image"
                    />
                  </div>
                ))}
              </Slider>
            </div>

            {/* Content bubble */}
            <div className="content-bubble">
              <h3>What We Provide</h3>
              <p>
                At TransformedbyT, we specialize in professional makeup, corporate
                styling, and masterclasses designed to enhance beauty and build
                confidence. Whether for weddings, photoshoots, or personal
                transformation, our services ensure you feel your absolute best.
              </p>
            </div>
            <section className="video-section">
              <video src="src/assets/TBT-Video1.MP4" autoPlay loop muted playsInline />
              <video src="src/assets/TBT-Video2.MP4" autoPlay loop muted playsInline />
              <video src="src/assets/TBT-Video3.MP4" autoPlay loop muted playsInline />
            </section>
          </div>
        </section>
      </div>
      <Footer /> {/* Add Footer here */}
    </div>
  );
};

export default Home;