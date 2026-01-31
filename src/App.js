import React, { useState } from 'react';
import './App.css';
import News from './News';   // make sure News.js exists

function App() {
  const [category, setCategory] = useState("general");

  return (
    <div className="App">
      <h1>News Application</h1>

      {/* buttons to change the category */}
      <button onClick={() => setCategory("general")}>General</button>
      <button onClick={() => setCategory("technology")}>Technology</button>
      <button onClick={() => setCategory("sports")}>Sports</button>

      {/* passing the category to News */}
      <News category={category} />
    </div>
  );
}

export default App;