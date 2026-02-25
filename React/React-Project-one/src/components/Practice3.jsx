import { useState, useEffect } from "react";

function Practice3() {
  const [data, setData] = useState([]);

  useEffect(() => {
    console.log("Fetching data...");

    setTimeout(() => {
      setData(["Item 1", "Item 2", "Item 3"]);
    }, 5000);
  }, []);

  return (
    <div>
      <h2>Data List</h2>

      {data.length === 0 ? (
        <p>Loading...</p>
      ) : (
        data.map((item, index) => <p key={index}>{item}</p>)
      )}
    </div>
  );
}

export default Practice3;
