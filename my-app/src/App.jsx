import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        console.log(data.products);
        setData(data.products);
      });
  }, []);

  return (
    <div className="box">
      {data.map((item) => {
        return (
          <div>
            <h2>{item.title}</h2>
            <img src={item.thumbnail} alt="" />
          </div>
        );
      })}
    </div>
  );
}

export default App;
