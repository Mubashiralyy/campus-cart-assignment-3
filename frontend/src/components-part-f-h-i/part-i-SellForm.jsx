// Part I1: SellForm is the form to create a new listing.
// It sends title and price as JSON to the NestJS API.
import { useState } from 'react';

function SellForm() {
  // State holds what user types in the inputs.
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');

  async function handleSubmit(event) {
    event.preventDefault(); // stop page reload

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
