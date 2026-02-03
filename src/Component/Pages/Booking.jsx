import React, { useState } from "react";
import "./Booking.css";
import bgVideo from "/src/assets/My/threeV.mp4";

const initialForm = {
    name: "",
    email: "",
    phone: "",
    roomType: "Single",
    nights: 1,
    extras: {
        breakfast: false,
        pickup: false,
    },
    totalPrice: 0,
};

const roomPrices = {
    Single: 1000,
    Double: 2000,
    Suite: 5000,
};

const extrasPrices = {
    breakfast: 200,
    pickup: 500,
};

const BookingForm = () => {
    const [formData, setFormData] = useState(initialForm);
    const [bookings, setBookings] = useState([]);
    const [editIndex, setEditIndex] = useState(null);


    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (name === "breakfast" || name === "pickup") {
            setFormData({ ...formData, extras: { ...formData.extras, [name]: checked, }, });
        } else {
            setFormData({ ...formData, [name]: type === "number" ? parseInt(value) : value, });
        }
    };

    const calculatePrice = () => {
        let price = roomPrices[formData.roomType] * formData.nights;
        if (formData.extras.breakfast) price += extrasPrices.breakfast;
        if (formData.extras.pickup) price += extrasPrices.pickup;
        return price;
    };


    const handleSubmit = (e) => {
        e.preventDefault();
        const booking = { ...formData, totalPrice: calculatePrice() };

        if (editIndex !== null) {

            const updated = [...bookings];
            updated[editIndex] = booking;
            setBookings(updated);
            setEditIndex(null);
        } else {

            setBookings([...bookings, booking]);
        }

        setFormData(initialForm);
    };


    const handleDelete = (index) => {
        const updated = bookings.filter((_, i) => i !== index);
        setBookings(updated);
    };


    const handleEdit = (index) => {
        setFormData(bookings[index]);
        setEditIndex(index);
    };

    return (
        <div className="booking-container">
            
          <video className="bg-video" autoPlay loop muted>
                           <source src={bgVideo} type="video/mp4" />
                       </video>

            <h2>Hotel Booking Form</h2>
            <form className="booking-form" onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required />

                <select name="roomType" value={formData.roomType} onChange={handleChange}>
                    <option value="Single">Single - ₹1000/night</option>
                    <option value="Double">Double - ₹2000/night</option>
                    <option value="Suite">Suite - ₹5000/night</option>
                </select>

                <input type="number" name="nights" value={formData.nights} min="1" onChange={handleChange} placeholder="Number of Nights" />

                <div className="extras">
                    <label><input type="checkbox" name="breakfast" checked={formData.extras.breakfast} onChange={handleChange} />Breakfast (₹200)</label>
                    <label><input type="checkbox" name="pickup" checked={formData.extras.pickup} onChange={handleChange} />Airport Pickup (₹500)</label>
                </div>

                <p className="total-price">Total Price: ₹{calculatePrice()}</p>
                <button type="submit">{editIndex !== null ? "Update Booking" : "Book Now"}</button>
            </form>


            <div className="booking-list">

                {bookings.map((b, i) => (
                    <div key={i} className="booking-item">
                        <p><strong>{b.name}</strong> | {b.email} | {b.phone}</p>
                        <p>
                            Room: {b.roomType}, Nights: {b.nights}, Extras:{" "}
                            {Object.keys(b.extras)
                                .filter((k) => b.extras[k])
                                .join(", ") || "None"}
                        </p>
                        <p>Total: ₹{b.totalPrice}</p>
                        <button onClick={() => handleEdit(i)}>Edit</button>
                        <button onClick={() => handleDelete(i)}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BookingForm;
