function Navbar() {

  function openCart() {
    alert("Cart Opened");
  }

  return (
    <div className="navbar">
      <h2>Amazon</h2>

      <input type="text" placeholder="Search Amazon" />

      <button onClick={openCart}>
        Cart
      </button>
    </div>
  );
}

export default Navbar;