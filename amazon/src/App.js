import "./App.css";

import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Product from "./components/Product";

function App() {
  return (
    <div>
      <Navbar />

      <Banner />

      <div className="product-container">
        <Product
          title="iPhone 15"
          price="79999"
          image="https://m.media-amazon.com/images/I/71d7rfSl0wL._SX679_.jpg"
        />

        <Product
          title="Boat Headphones"
          price="1999"
          image="https://m.media-amazon.com/images/I/61CGHv6kmWL._SX679_.jpg"
        />
      </div>
    </div>
  );
}

export default App;