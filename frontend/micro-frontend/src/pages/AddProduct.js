import React, { useState } from "react";
import { addProductApi } from "../api/productApi";

export default function AddProduct() {
  const [form, setForm] = useState({ name: "", price: "" });
  const [image, setImage] = useState(null);

  const submitProduct = async () => {
    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("price", form.price);
    fd.append("image", image);

    await addProductApi(fd);
    alert("Product Added!");
  };

  return (
    <div>
      <h2>Add Product</h2>

      <input
        placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="Price"
        type="number"
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />

      <input type="file" onChange={(e) => setImage(e.target.files[0])} />

      <button onClick={submitProduct}>Upload</button>
    </div>
  );
}
