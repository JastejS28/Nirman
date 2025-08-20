import React from 'react';
import { Link } from 'react-router-dom';
import './styles/components.css';

const Home = () => {
    return (
        <div className="home-container">
            <h1>Welcome to the React-FastAPI Application</h1>
            <p>This application allows you to process data efficiently using our FastAPI backend.</p>
            <div className="home-links">
                <Link to="/process" className="btn btn-primary">Get Started</Link>
            </div>
        </div>
    );
};

export default Home;