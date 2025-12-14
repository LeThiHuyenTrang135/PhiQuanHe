import "./LatestBlog.css";

function LatestBlog() {
  return (
    <section className="latest-blog spad">
      <div className="container">
        <div className="blog-grid">
          <div className="col-lg-12 text-center">
            <div className="section-title">
              <h2>From The Blog</h2>
            </div>
          </div>
        </div>

        <div className="row">
          {/* BLOG 1 */}
          <div className="col-lg-4 col-md-6">
            <div className="single-latest-blog">
              <img src="/img/latest-1.jpg" alt="" />
              <div className="latest-text">
                <div className="tag-list">
                  <span className="tag-item">
                    <i className="fa fa-calendar-o"></i> May 4, 2025
                  </span>
                  <span className="tag-item">
                    <i className="fa fa-comment-o"></i> 5
                  </span>
                </div>
                <h4>The Best Street Style From London Fashion Week</h4>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
            </div>
          </div>

          {/* BLOG 2 */}
          <div className="col-lg-4 col-md-6">
            <div className="single-latest-blog">
              <img src="/img/latest-2.jpg" alt="" />
              <div className="latest-text">
                <div className="tag-list">
                  <span className="tag-item">
                    <i className="fa fa-calendar-o"></i> May 4, 2025
                  </span>
                  <span className="tag-item">
                    <i className="fa fa-comment-o"></i> 5
                  </span>
                </div>
                <h4>The Best Street Style From London Fashion Week</h4>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
            </div>
          </div>

          {/* BLOG 3 */}
          <div className="col-lg-4 col-md-6">
            <div className="single-latest-blog">
              <img src="/img/latest-3.jpg" alt="" />
              <div className="latest-text">
                <div className="tag-list">
                  <span className="tag-item">
                    <i className="fa fa-calendar-o"></i> May 4, 2025
                  </span>
                  <span className="tag-item">
                    <i className="fa fa-comment-o"></i> 5
                  </span>
                </div>
                <h4>The Best Street Style From London Fashion Week</h4>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* BENEFIT */}
        <div className="benefit-items">
          <div className="row">
            <div className="col-lg-4">
              <div className="single-benefit">
                <div className="sb-icon">
                  <img src="/img/icon-1.png" alt="" />
                </div>
                <div className="sb-text">
                  <h6>Free Shipping</h6>
                  <p>For all order over $99</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="single-benefit">
                <div className="sb-icon">
                  <img src="/img/icon-2.png" alt="" />
                </div>
                <div className="sb-text">
                  <h6>Delivery on time</h6>
                  <p>If good have problems</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="single-benefit">
                <div className="sb-icon">
                  <img src="/img/icon-3.png" alt="" />
                </div>
                <div className="sb-text">
                  <h6>Secure payment</h6>
                  <p>100% secure payment</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default LatestBlog;
