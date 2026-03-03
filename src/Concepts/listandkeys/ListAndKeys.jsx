import { Fragment } from "react";

const ListAndKeys = () => {
  let arr = ["sundari", "sheela", "mala"];
  return (
    <div>
      {arr.map((ele, index) => {
        return (
          // <h1 key={index}>{ele}</h1>
          <Fragment key={index}>
            <h1>{ele}</h1>
            <p>ii</p>
          </Fragment>
        );
      })}
    </div>
  );
};
export default ListAndKeys;
