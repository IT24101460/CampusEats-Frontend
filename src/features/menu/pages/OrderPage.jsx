import { useState } from "react";

function OrderPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    quantity: 1,
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });

    setSuccess(false);
  }

  function validate() {
    const newErrors = {};

    if (!form.name.trim()) {
  newErrors.name = "Name is required";
} else if (form.name.trim().length < 3) {
  newErrors.name = "Name must be at least 3 characters";
}

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!form.email.includes("@")) {
      newErrors.email = "Enter a valid email";
    }

    if (Number(form.quantity) < 1) {
      newErrors.quantity = "Quantity must be at least 1";
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validate();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSuccess(true);
    }
  }

  return (
    <div>
      <h2>Place Order</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
          />

          {errors.name && <p>{errors.name}</p>}
        </div>

        <div>
          <label>Email</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
          />

          {errors.email && <p>{errors.email}</p>}
        </div>

        <div>
          <label>Quantity</label>
          <input
            type="number"
            name="quantity"
            value={form.quantity}
            onChange={handleChange}
          />

          {errors.quantity && <p>{errors.quantity}</p>}
        </div>

        <button type="submit">Place Order</button>
      </form>

      {success && <p>Order placed successfully!</p>}
    </div>
  );
}

export default OrderPage;