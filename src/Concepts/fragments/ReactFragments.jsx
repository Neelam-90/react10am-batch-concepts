import { Fragment } from "react";

const ReactFragments = () => {
  let arr = ["sundari", "sheela", "mala"];
  return (
    <>
      {/* <ul>
        {arr.map((ele) => (
          <>
            <li>{ele}</li>
            <a href="">{ele}</a>
          </>
        ))}
      </ul> */}

      <Fragment>
        <h1>hii</h1>
      </Fragment>
    </>
  );
};
export default ReactFragments;
