import "./Footer.css";


function Footer() {
  return (
    <footer className="footer-section">
      {/* FOOTER TOP */}
      <div className="container">
        <div className="row">
          {/* COL 1 */}
          <div className="col-lg-3">
            <h5>Phi Quan He</h5>
            <p>Address: Da Nang</p>
            <p>Phone: +84 123456788</p>
            <p>Email: LeThiHuyenTrang@gmail.com</p>
</div>

          {/* COL 2 */}
          <div className="col-lg-3">
            <h5>Information</h5>
            <ul>
              <li>About Us</li>
              <li>Checkout</li>
              <li>Contact</li>
              <li>Services</li>
            </ul>
          </div>

          {/* COL 3 */}
          <div className="col-lg-3">
            <h5>My Account</h5>
            <ul>
              <li>My Account</li>
              <li>Contact</li>
              <li>Shopping Cart</li>
              <li>Shop</li>
            </ul>
          </div>

          {/* COL 4 */}
          <div className="col-lg-3">
            <h5>Join Our Newsletter Now</h5>
            <p>
              Get E-mail updates about our latest shop and special offers.
            </p>
            <input type="text" placeholder="Enter Your Mail" />
          </div>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="copyright-reserved">
        <div className="container">
          <div className="row">
            <div className="col-lg-12" style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}>
              <div className="copyright-text">
                Copyright © {new Date().getFullYear()} All rights reserved | This
                template is made with{" "}
                <i className="fa fa-heart-o"></i> by Huyen Trang
              </div>

              <div className="payment-pic">
                <img src="/img/payment-method.png" alt="payment" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
