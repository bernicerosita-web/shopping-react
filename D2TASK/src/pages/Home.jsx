// import React from 'react'
// import { useState} from 'react'
// import { FaSearch} from 'react-icons/fa'
// import { useNavigate } from 'react-router-dom'

// function Home() {
//   const navigate = useNavigate();
//   const [search, setSearch] = useState("");
//   const categories = ["Clothes","Sneakers","Gadgets","Snacks"];

//     const handleSearch = (event)=>{
//         setSearch(event.target.value);
//     };
//   return (
//     <div>
//       Hello, What's On Your List Today?<br></br>
//       <FaSearch className='search-icon'/>&nbsp;
//       <input type = "text" placeholder = "Search" value = {search} onChange = {handleSearch}
//       style={{width: "250px",borderRadius: "9px",border: "solid gray"}}/>
//       <button onClick={() => navigate("/cart")}>Cart</button>
//       {categories.map((c) => (
//       <div key={c} onClick={() => navigate(`/Product/${c}`)}>{c}</div>
//       ))}
//     </div>
//   );
// }

// export default Home;

import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const categories = ["Clothes", "Acessories", "Games", "Footwear"];
  return (
    <div style={{ padding: 40 }}>
      <h2 style={{color: 'green',textAlign: 'center'}}>Chameleon</h2>
      <button
        onClick={() => navigate("/cart")}
        style={{ position: "absolute", right: 20, top: 20 }}
      >
        Cart
      </button>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,150px)", gap: 100, justifyContent: "center", marginTop: 40 }}>
        {categories.map((c) => (
          <div
            key={c}
            onClick={() => navigate(`/product/${c}`)}
            style={{
              border: "6px solid green",
              padding: 40,
              borderRadius: 10,
              textTransform: "capitalize",
              cursor: "pointer",
            }}
          >
            {c}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;