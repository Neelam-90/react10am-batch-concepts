import React, { Fragment, useEffect, useState } from "react";

import axios from "axios";
import Notes from "./NOtes";
import { useParams } from "react-router-dom";

const AllNotes = () => {
  const [allnotes, setAllNotes] = useState([]);
  const { userId } = useParams();
  const getNotes = async () => {
    try {
      const { data } = await axios.get("/notes");
      const filterData = data.filter((note) => note.userId === userId);
      setAllNotes(filterData);
    } catch (error) {
      toast.error("Something went wrong", { position: "top-center" });
      console.log(error.message);
    }
  };
  useEffect(() => {
    getNotes();
  }, []);
  console.log(allnotes);

  return (
    <div className="w-full items-center flex flex-wrap">
      {allnotes?.map((note, index) => {
        return (
          <Fragment key={index}>
            <Notes data={note} />
          </Fragment>
        );
      })}
    </div>
  );
};

export default AllNotes;
