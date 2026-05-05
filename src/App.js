function App() {
  const foods = ["Pizza", "Biryani", "Burger", "Pasta"];

  // Function to update message
  function showLove(food) {
    document.getElementById("msg").innerText =
      "I love " + food + "!";
  }

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      
      <h2>My Favorite Foods</h2>

      <ul style={{ listStyle: "none" }}>
        {foods.map((food, index) => (
          <li key={index} style={{ margin: "10px" }}>
            
            {food}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => showLove(food)}
            >
              Love it
            </button>
          </li>
        ))}
      </ul>

      {/* Message */}
      <p id="msg">Select a food that you love!</p>

    </div>
  );
}

export default App;