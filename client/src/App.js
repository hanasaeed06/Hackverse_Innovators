import React, { useState } from 'react';
import axios from 'axios';
import { QRCodeCanvas } from 'qrcode.react';
import { QrReader } from 'react-qr-reader';
import './App.css';

function App() {
  const [preferences, setPreferences] = useState('');
  const [tips, setTips] = useState([]);
  const [productToBuy, setProductToBuy] = useState('');
  const [scanResult, setScanResult] = useState('');
  const [cart, setCart] = useState([]);
  const [showBill, setShowBill] = useState(false);
  const [shoppingItem, setShoppingItem] = useState('');
  const [shoppingList, setShoppingList] = useState([]);

  const getRecommendations = async () => {
    try {
      const res = await axios.post('http://localhost:5000/recommend', { preferences });
      setTips(res.data.tips);
    } catch (err) {
      console.error('Error fetching recommendations:', err);
    }
  };

  const handleScan = (data) => {
    if (data) {
      setScanResult(data);
      setCart((prevCart) => {
        if (!prevCart.includes(data)) return [...prevCart, data];
        return prevCart;
      });
      setShoppingList((prevList) =>
        prevList.map((item) => (item.name === data ? { ...item, status: '✔️' } : item))
      );
    }
  };

  const handleCheckout = () => {
    setShowBill(true);
  };

  const clearCart = () => {
    setCart([]);
    setScanResult('');
    setShowBill(false);
  };

  const addShoppingItem = () => {
    if (shoppingItem && !shoppingList.find(item => item.name === shoppingItem)) {
      setShoppingList([...shoppingList, { name: shoppingItem, status: '⏱️' }]);
      setShoppingItem('');
    }
  };

  const clearShoppingList = () => {
    setShoppingList([]);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>HackCart</h1>
        <nav className="nav">
          <a href="#">Best Sellers</a>
          <a href="#">New Releases</a>
          <a href="#">Today's Deals</a>
          <a href="#">Customer Service</a>
        </nav>
      </header>

      <div className="hero">
        <h2>Hack-ready essentials, just a click away</h2>
        <button className="hero-btn">Buy Now</button>
      </div>

      <div className="container">
        {/* Smart Shopping List */}
        <section className="section">
          <h3>📝 Smart Shopping List</h3>
          <input
            type="text"
            placeholder="Add item to list..."
            value={shoppingItem}
            onChange={(e) => setShoppingItem(e.target.value)}
          />
          <button onClick={addShoppingItem}>➕ Add</button>
          <button onClick={clearShoppingList}>❌ Clear</button>
          <ul>
            {shoppingList.map((item, index) => (
              <li key={index}>{item.name} {item.status}</li>
            ))}
          </ul>
        </section>

        {/* AI-Based Product Tips */}
        <section className="section">
          <h3>🤖 AI Product Tips</h3>
          <input
            type="text"
            placeholder="Enter shopping preference..."
            value={preferences}
            onChange={(e) => setPreferences(e.target.value)}
          />
          <button onClick={getRecommendations}>Get AI Tips</button>
          <ul>
            {tips.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>
        </section>

        {/* QR Code Generator */}
        <section className="section">
          <h3>📦 Generate Product QR Code</h3>
          <input
            type="text"
            placeholder="Enter product name..."
            value={productToBuy}
            onChange={(e) => setProductToBuy(e.target.value)}
          />
          <div className="qrcode">
            <QRCodeCanvas value={productToBuy || 'Product'} size={128} />
          </div>
        </section>

        {/* QR Scanner */}
        <section className="section qr-section" style={{ marginBottom: '1rem' }}>
          <h3>📷 Scan Product</h3>
          <div className="scanner" style={{ height: '50px', overflow: 'hidden' }}>
            <QrReader
              constraints={{ facingMode: 'environment' }}
              onResult={(result, error) => {
                if (!!result) {
                  handleScan(result?.text);
                }
              }}
              style={{ width: '100%' }}
            />
          </div>

          {scanResult && (
            <div className="scan-result">
              <strong>Scanned Product:</strong> {scanResult}
              <p>✅ Added to cart.</p>
            </div>
          )}
        </section>

        {/* Cart */}
        <section className="section">
          <h3>🛒 Cart</h3>
          <ul>
            {cart.map((item, index) => (
              <li key={index}>🛍️ {item}</li>
            ))}
          </ul>

          {cart.length > 0 && (
            <div className="buttons">
              <button onClick={handleCheckout}>🧾 Checkout</button>
              <button onClick={clearCart}>❌ Clear Cart</button>
            </div>
          )}
        </section>

        {/* Bill Summary */}
        {showBill && (
          <section className="section bill">
            <h3>🧾 Bill Summary</h3>
            <ul>
              {cart.map((item, index) => (
                <li key={index}>{item} - ₹100</li>
              ))}
            </ul>
            <hr />
            <strong>Total: ₹{cart.length * 100}</strong>
          </section>
        )}

        {/* AR Overlay */}
        <section className="section">
          <h3>👓 AR Product Overlay</h3>
          <button onClick={() => window.open("/AROverlay.html", "_blank")}>Launch AR View</button>
        </section>
      </div>

      <footer className="footer">
        <p>© Innovators - HackCart 2025</p>
      </footer>
    </div>
  );
}

export default App;
