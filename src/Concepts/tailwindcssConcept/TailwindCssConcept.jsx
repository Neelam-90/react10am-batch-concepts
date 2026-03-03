import React from "react";

const TailwindCssConcept = () => {
  const arr = [1, 2, 3, 4, 5, 67, 8, 9];
  return (
    <div>
      {/* <h1 className="bg-[black] text-red-500 text-[100px] font-extrabold underline uppercase">
        TailwindCssConcept
      </h1> */}
      {arr.map((ele, idx) => {
        return (
          <div key={idx} className="">
            {ele}
          </div>
        );
      })}
    </div>
  );
};
export default TailwindCssConcept;
