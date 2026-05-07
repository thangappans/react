function Product(props) {

  function handleClick() {
    alert("Product Added to Cart");
  }

  return (
    <div className="product">
      <img src={props.image} alt="product" />

      <h3>{props.title}</h3>

      <p>₹{props.price}</p>

      <button onClick={handleClick}>
        Add to Cart
      </button>
    </div>
  );
}

export default Product;