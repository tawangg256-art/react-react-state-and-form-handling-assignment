import { useState } from "react";

function ProductForm() {
  // 1. Create states
  const [product, setProduct] = useState({
    name: "",
    image: "",
    price: "",
    description: "",
    email: "",
  });

  const [errors, setErrors] = useState({});

  // 2. Handle input changes
  function handleChange(e) {
    const name = e.target.name;
    const value = e.target.value;

    setProduct({
      ...product,
      [name]: value,
    });
  }

  // 3. Validate product information
  function validateProduct() {
    const newErrors = {};

    if (product.name.trim() === "") {
      newErrors.name = "Name is required.";
    }

    if (product.image.trim() === "") {
      newErrors.image = "Image is required.";
    }

    if (product.price === "") {
      newErrors.price = "Price is required.";
    } else if (Number(product.price) < 0) {
      newErrors.price = "Price cannot be less than 0.";
    }

    if (product.description.trim() === "") {
      newErrors.description = "Description is required.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (product.email.trim() === "") {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(product.email)) {
      newErrors.email = "Invalid email format.";
    }

    return newErrors;
  }

  // 4. Handle form submission
  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = validateProduct();

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert(
        JSON.stringify(
          {
            ...product,
            price: Number(product.price),
          },
          null,
          2
        )
      );
    }
  }

  // 5. Render the UI
  return (
    <form
      className="post-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <h1>Create Product Form</h1>

      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={product.name}
            onChange={handleChange}
          />
        </label>

        {errors.name && (
          <p className="error-message">{errors.name}</p>
        )}
      </div>

      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={product.image}
            onChange={handleChange}
          />
        </label>

        {errors.image && (
          <p className="error-message">{errors.image}</p>
        )}
      </div>

      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={product.price}
            onChange={handleChange}
          />
        </label>

        {errors.price && (
          <p className="error-message">{errors.price}</p>
        )}
      </div>

      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            placeholder="Enter description here"
            value={product.description}
            onChange={handleChange}
            rows={4}
            cols={30}
          />
        </label>

        {errors.description && (
          <p className="error-message">
            {errors.description}
          </p>
        )}
      </div>

      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            value={product.email}
            onChange={handleChange}
          />
        </label>

        {errors.email && (
          <p className="error-message">{errors.email}</p>
        )}
      </div>

      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;