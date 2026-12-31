// Part (i)(i): SellForm, controlled inputs posting JSON to the API.
import { useState } from 'react';

function SellForm() {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');

  async function handleSubmit(event) {
    event.preventDefault(); // stop the page reloading
    await fetch('http://localhost:3000/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({ title, price: Number(price) }),
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Title"
      />
      <input
        value={price}
        onChange={(event) => setPrice(event.target.value)}
        placeholder="Price"
        type="number"
      />
      <button type="submit">Sell</button>
    </form>
  );
}

export default SellForm;
