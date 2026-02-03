import React from "react";
import "./Home.css";
import bgVideo from "/src/assets/My/mp3.mp4";

const Home = () => {
    return (
        <>
            <section className="one">

                <video className="bg-video" autoPlay loop muted>
                    <source src={bgVideo} type="video/mp4" />
                </video>

                <div className="overlay">
                    <h1>Welcome To Our Luxury Hotel</h1>
                    <p>Experience comfort, elegance & world-class hospitality</p>
                    <button className="btn">Book Your Stay</button>
                </div>
            </section>


            <section className="info-section">
                <div className="info-card">
                    <img src="/img/image.png" alt="Luxury Rooms" />
                    <h2>Luxury Rooms</h2>
                    <p>Modern rooms with premium facilities & beautiful views.</p>
                </div>
                <div className="info-card">
                    <img src="/img/image copy.png" alt="Best Services" />
                    <h2>Best Services</h2>
                    <p>24/7 support, room service, free Wi-Fi & more.</p>
                </div>
                <div className="info-card">
                    <img src="/img/image copy 2.png" alt="Perfect Location" />
                    <h2>Perfect Location</h2>
                    <p>Located near top attractions & peaceful surroundings.</p>
                </div>
            </section>
        </>
    );
};

export default Home;
