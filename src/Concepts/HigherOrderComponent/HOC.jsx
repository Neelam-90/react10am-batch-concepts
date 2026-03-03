import React from "react";
import Bike from "./Bike";
import PetrolPump from "./PetrolPump";

const HOC = () => {
  return (
    <div>
      <PetrolPump>
        <Bike name="H2R" />
      </PetrolPump>
      <Bike name="splender" />
    </div>
  );
};
export default HOC;
//petrolpump : higher order compoennet
//bike is the argument to petrol pump
// <Bike name="H2R" /> gets some extra features / functionality
