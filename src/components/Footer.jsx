import React from "react";

const Footer = () => {
    return (
        <React.StrictMode>
            <div className="footer">
                <div className = "description">
                    <p>
                        My Personal Website <br />
                        Created by <a target="_blank" rel="noopener noreferrer" href = "https://www.linkedin.com/in/duncan-barnes-92a999220/" >Duncan Barnes</a>
                    </p>
                </div>
                <div className="social-media">
                    <a target="_blank" rel="noopener noreferrer" href = "https://github.com/RenegadeB5"><img className = "external-image" src = "/assets/images/GitHub_Lockup_Light.png"></img></a>
                    <a target="_blank" rel="noopener noreferrer" href = "https://www.linkedin.com/in/duncan-barnes-92a999220/"><img className = "external-image" src = "/assets/images/LI-Logo.png"></img></a>
                </div>
                
            </div>
        </React.StrictMode>

    );
}

export default Footer;