import React from 'react';
import './EventPlanner.css'; // Import CSS file for styling

const EventPlanner = () => {
    return (
        <div className="event-planner-container">
            <header>
                <h1>Welcome to Event Planner</h1>
            </header>
       
            <section className= "Description">
                <p>
                    Plan and organize your events effortlessly with Event Planner.
                    Form birthdays to corporate meetings, we've got you coverd.
                </p>
                <button className="get-started-button">Get Started</button>
            </section>
           
            <section className= "events_categories">
                <ul>
                <h2>Social Events:</h2>
                <li>Birthday parties</li>
                <li>Anniversary celebrations</li>
                <li>Weeding receptions</li>
                <li>Baby showers</li>
                <li>Graduation parties</li>
                <li>Family reunions</li>
                </ul>

                <ul>
                <h2>Entertainment Events:</h2>
                <li>Concerts</li>
                <li>Music Festivals</li>
                <li>Film Screenings</li>
                <li>Comedy Shows</li>
                <li>Art Exhibitions</li>
                <li>Cultural Events</li>
                </ul>

                <ul>
                <h2>Community Events:</h2>
                <li>Fundraising events</li>
                <li>Charity galas</li>
                <li>Volunteer drives</li>
                <li>Neighborhood block parties</li>
                <li>Community festivals</li>
                <li>Cultural celebrations</li>
                </ul> 
            </section>
        
            <section className="features">
                <h2>Features</h2>
                <ul>
                    <li>Easy event creation and management</li>
                    <li>Customizable event templates</li>
                    <li>Guest list management</li>
                    <li>Real-time collaboration</li>
                    <li>Reminders and notifications</li>
                </ul>    
            </section>
        
            <section className="testimonials">
                <h2>Testimonials</h2>
                <div className="testimonial">
                    <p>"Event Planner made organuzung my weeding a breeze. Highly recommended!"</p>
                    <p className="author">- Emily Johnson</p>
                </div>

                <div className="testimonial">
                    <p>"I use Event Planner for all the event my corporate events. It saves me so much time and effort!"</p>
                    <p className="author">- John Smith</p>
                </div>
            </section>
       
            <section className="contact">
                <h2>Contact us</h2>
                <form>
                    <input type="text" placeholder="name"/>
                    <input type="email" placeholder="Email"/>
                    <textarea placeholder="Message"></textarea>
                    <button className="submit-button">Send</button>
                </form>
            </section>
        </div>
    );
};

export default EventPlanner;
