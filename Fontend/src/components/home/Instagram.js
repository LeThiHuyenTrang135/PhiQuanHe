import "./Instagram.css";

function Instagram() {
  const images = [
    "/insta-1.jpg",
    "/insta-2.jpg",
    "/insta-3.jpg",
    "/insta-4.jpg",
    "/insta-5.jpg",
    "/insta-6.jpg",
  ];

  return (
    <div className="instagram-photo">
      {images.map((img, index) => (
        <div
          key={index}
          className="insta-item"
          style={{ backgroundImage: `url(${img})` }}
        >
          <div className="inside-text">
            <i className="ti-instagram"></i>
            <h5>
              <a href="#">hhom9_Collection</a>
            </h5>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Instagram;
