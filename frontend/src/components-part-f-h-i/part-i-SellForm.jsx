// Part I1: SellForm, the page where a logged-in seller creates a
// listing. It collects title and price, then sends them as JSON
// to POST http://localhost:3000/products. On the backend that
// request passes the guard (Part D2), DTO validation (Part C1),
// the controller (Part C2) and is saved by the service (Part E3).
import { useState } from 'react';

function SellForm() {
  // Controlled inputs: React state holds what the user typed.
  // value shows the state in the input, onChange updates the state
  // on every keystroke, so React always knows the current text.
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');

  // Runs when the Sell button submits the form.
  async function handleSubmit(event) {
    event.preventDefault(); // stop the page reloading
    // Send the new product to the NestJS API as JSON.
    // Content-Type tells the backend the body is JSON, and
    // Authorization carries the login token the guard (Part D2)
    // checks. price is converted to a number because the DTO
    // (Part C1) requires a positive number, not text.
    await fetch('http://localhost:3000/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({ title, price: Number(price) }),
    });
  }

  // The form UI: two controlled inputs and a submit button.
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
