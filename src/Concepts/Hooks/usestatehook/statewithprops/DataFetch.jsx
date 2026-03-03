import { useState } from "react";
import Card from "./Card";
import { OrbitProgress } from "react-loading-indicators";

const DataFetch = () => {
  const [Data, setData] = useState([]);
  const [load, setload] = useState();
  //   console.log(load);

  const fdata = async () => {
    setload(true);
    try {
      const response = await fetch("https://api.github.com/users");
      const res = await response.json();
      setTimeout(() => {
        setData(res);
        setload(false);
      }, 1000);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteuser = (id) => {
    const filterdata = Data.filter((ele) => ele.id !== id);
    setData(filterdata);
  };

  return (
    <div>
      <div className="btn">
        <button id="bt" onClick={fdata}>
          Fetch data
        </button>
      </div>
      <div>
        {load ? (
          <div className="load">
            <OrbitProgress color="#32cd32" size="medium" text="" textColor="" />
          </div>
        ) : (
          <div className="main">
            {Data.map((user) => (
              <Card user={user} deleteuser={deleteuser} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DataFetch;
