import React from'react'
import "./gallery.css";
import image1 from"../assets/image1.jpeg";
import image2 from"../assets/image2.jpg";
import image3 from"../assets/image3.jpg";
import image4 from"../assets/image4.jpg";
import image7 from"../assets/image7.jpg";
import image6 from"../assets/image6.jpg";
import image5 from"../assets/image5.jpg";
import image9 from"../assets/image9.jpg";
import image10 from"../assets/image10.jpg";
import image11 from"../assets/image11.jpg";
import image12 from"../assets/image12.jpg";
import image13 from"../assets/image13.jpeg.jpg";
import image14 from"../assets/image14.jpg";
import image15 from"../assets/image15.jpg";
import image16 from"../assets/image16.jpg";
import image17 from"../assets/image17.jpg";


function Gallery() {
  return (
    <div className="Gallery-page">
      <h1 className="gallery-title">our gallery</h1>

      <div className="gallery">

        {/* Column 1 */}
        <div className="column">
          <img src={image1} classname="small"alt="weddding" />
          <img src={image2} className="small" alt="birthday" />
          <img src={image3} className="small" alt="marriage" />
          <img src={image15} className="tall" alt="jewel" />
          
        </div>
        {/* Column 2 */}
        <div className="column">
          <img src={image4} className="tall" alt="bride" />
          <img src={image7} className="tall" alt="campfire" />
          <img src={image12} className="medium" alt="tradtional photos" />
          

        </div>

        {/* Column 3 */}
        <div className="column">
          <img src={image6} className="medium" alt="marriage" />
          <img src={image5} className="tall" alt="mehandi" />
          <img src={image13} className="medium" alt="friend" />
          <img src={image16} className="tall" alt="land" />
        </div>

        {/* Column 4 */}
        <div className="column">
          <img src={image9}className="medium" alt="holi" />
          <img src={image10} className="medium" alt="babyphotoshoot" />
          <img src={image11} className="small" alt="shoot" />
          <img src={image14} className="medium" alt="nature" />
          <img src={image17} className="medium" alt="food" />


        </div>

      </div>
    </div>
  );
}

export default Gallery;