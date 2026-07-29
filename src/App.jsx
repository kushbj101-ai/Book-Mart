import "./App.css";

function App() {
  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <h2>📚 Book Mart</h2>

        <ul>
          <li>Home</li>
          <li>Books</li>
          <li>Categories</li>
          <li>Authors</li>
          <li>Reviews</li>
          <li>Contact</li>
        </ul>

        <button>Shop Now</button>
      </nav>


      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">

          <h1>
            Discover Stories That Inspire Your Mind
          </h1>

          <p>
            Welcome to Book Mart, your destination for
            bestsellers, novels, educational books,
            biographies and timeless classics.
          </p>

          <button>Explore Books</button>

        </div>

      </section>


      {/* Search */}
      <section className="search">

        <input 
          type="text"
          placeholder="Search your favourite book..."
        />

        <button>Search</button>

      </section>


      {/* Featured Books */}

      <section>

        <h2 className="title">
          Featured Books
        </h2>

        <div className="book-container">

          <div className="book-card">
            <img src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400"/>
            <h3>Atomic Habits</h3>
            <p>James Clear</p>
            <b>₹599</b>
          </div>


          <div className="book-card">
            <img src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400"/>
            <h3>The Alchemist</h3>
            <p>Paulo Coelho</p>
            <b>₹499</b>
          </div>


          <div className="book-card">
            <img src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400"/>
            <h3>Rich Dad Poor Dad</h3>
            <p>Robert Kiyosaki</p>
            <b>₹399</b>
          </div>

        </div>

      </section>


      {/* Categories */}

      <section className="categories">

        <h2 className="title">
          Explore Categories
        </h2>


        <div className="category-grid">

          <div>📖 Fiction</div>
          <div>❤️ Romance</div>
          <div>🎓 Education</div>
          <div>💼 Business</div>
          <div>🚀 Science</div>
          <div>🕵 Mystery</div>

        </div>

      </section>


      {/* Best Sellers */}

      <section>

        <h2 className="title">
          Best Sellers
        </h2>


        <div className="seller-grid">

          <div>
            <h3>Psychology of Money</h3>
            ⭐⭐⭐⭐⭐
          </div>

          <div>
            <h3>Ikigai</h3>
            ⭐⭐⭐⭐⭐
          </div>

          <div>
            <h3>Deep Work</h3>
            ⭐⭐⭐⭐⭐
          </div>


        </div>


      </section>


      {/* Why Choose */}

      <section className="why">

        <h2 className="title">
          Why Choose Book Mart?
        </h2>


        <div className="why-grid">

          <div>
            📚
            <h3>10,000+ Books</h3>
            <p>Huge collection of books.</p>
          </div>


          <div>
            🚚
            <h3>Fast Delivery</h3>
            <p>Quick and safe delivery.</p>
          </div>


          <div>
            💳
            <h3>Secure Payment</h3>
            <p>Easy payment options.</p>
          </div>


        </div>

      </section>


      {/* Authors */}

      <section>

        <h2 className="title">
          Popular Authors
        </h2>


        <div className="authors">

          <div>
            <h3>J.K Rowling</h3>
            <p>Fantasy Writer</p>
          </div>


          <div>
            <h3>James Clear</h3>
            <p>Self Improvement Author</p>
          </div>


          <div>
            <h3>Paulo Coelho</h3>
            <p>Novel Writer</p>
          </div>

        </div>


      </section>


      {/* Reviews */}

      <section className="reviews">

        <h2 className="title">
          Customer Reviews
        </h2>


        <div className="review-grid">


          <div>
            ⭐⭐⭐⭐⭐
            <p>
              Amazing collection and great service.
            </p>
          </div>


          <div>
            ⭐⭐⭐⭐⭐
            <p>
              Best bookstore experience.
            </p>
          </div>


          <div>
            ⭐⭐⭐⭐⭐
            <p>
              Affordable books with fast delivery.
            </p>
          </div>


        </div>


      </section>



      {/* Stats */}

      <section className="stats">

        <div>
          <h1>10K+</h1>
          <p>Books</p>
        </div>

        <div>
          <h1>50K+</h1>
          <p>Customers</p>
        </div>

        <div>
          <h1>500+</h1>
          <p>Authors</p>
        </div>

        <div>
          <h1>4.9⭐</h1>
          <p>Rating</p>
        </div>

      </section>



      {/* Newsletter */}

      <section className="newsletter">

        <h2>
          Subscribe For Latest Books
        </h2>

        <input placeholder="Enter your email"/>

        <button>
          Subscribe
        </button>

      </section>



      {/* Contact */}

      <section className="contact">

        <h2 className="title">
          Contact Book Mart
        </h2>

        <p>
          📍 Delhi, India
        </p>

        <p>
          📞 +91 9876543210
        </p>

        <p>
          ✉ support@bookmart.com
        </p>

      </section>



      {/* Footer */}

      <footer>

        <h2>
          📚 Book Mart
        </h2>

        <p>
          Your gateway to endless stories.
        </p>

        <p>
          © 2026 Book Mart All Rights Reserved
        </p>

      </footer>


    </div>
  );
}

export default App;