import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="socal">
            <section className="socal-one">
                <div className="socal-text">
                    <h1>Welcome to Paradise Stay</h1>
                    <p>Where luxury meets comfort</p>
                </div>
            </section>

            <section className="main">
                <h2>Our Story</h2>
                <p>
                    At Paradise Stay, we believe in providing an unforgettable experience.
                    From elegant rooms to exquisite dining, every detail is designed to give you comfort and luxury.
                </p>

                <h2>Why Choose Us</h2>
                <div className="features">
                    <div className="feature">
                        <span className="feature-icon">🏨</span>
                        <h3>Luxury Rooms</h3>
                        <p>Spacious rooms with stunning views and modern amenities.</p>
                    </div>
                    <div className="feature">
                        <span className="feature-icon">🍴</span>
                        <h3>Fine Dining</h3>
                        <p>Gourmet cuisine prepared by world-class chefs.</p>
                    </div>
                    <div className="feature">
                        <span className="feature-icon">💆‍♀️</span>
                        <h3>Spa & Wellness</h3>
                        <p>Relax and rejuvenate with our wellness services.</p>
                    </div>
                    <div className="feature">
                        <span className="feature-icon">🏊‍♂️</span>
                        <h3>Infinity Pool</h3>
                        <p>Enjoy breathtaking views while you swim.</p>
                    </div>

                    <div className="feature">
                        <span className="feature-icon">🛏️</span>
                        <h3>Premium Bedding</h3>
                        <p>Ultra-soft mattresses and luxury linens for a peaceful night’s sleep.</p>
                    </div>

                    <div className="feature">
                        <span className="feature-icon">🛁</span>
                        <h3>Luxury Bathrooms</h3>
                        <p>Modern bathrooms with rain showers, toiletries, and hot water 24/7.</p>
                    </div>

                    <div className="feature">
                        <span className="feature-icon">🍽️</span>
                        <h3>In-Room Dining</h3>
                        <p>Enjoy delicious meals delivered to your room anytime, day or night.</p>
                    </div>

                    <div className="feature">
                        <span className="feature-icon">❄️</span>
                        <h3>Climate-Controlled Rooms</h3>
                        <p>Individually air-conditioned rooms to keep you comfortable in every season.</p>
                    </div>

                </div>
            </section>


        </div>
    );
};

export default About;
