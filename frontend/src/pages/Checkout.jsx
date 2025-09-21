import api from "../utils/api";

export default function Checkout() {
  const handleCheckout = async () => {
    try {
      const res = await api.post("/checkout", {
        items: [{ productId: "123", qty: 2 }],
        total: 200
      });
      alert("Order placed!");
    } catch (err) {
      if (err.response?.status === 401) {
        alert("Please log in to checkout.");
      } else {
        alert(err.response?.data?.message || "Checkout failed");
      }
    }
  };

  return <button onClick={handleCheckout}>Checkout</button>;
}
