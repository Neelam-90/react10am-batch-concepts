import Card from "./Card";

const DefaultPropsConcept = () => {
  const data = [
    {
      username: "neelam",
      age: 22,
    },
    {
      age: 23,
    },
    {
      username: "sundari",
    },
  ];

  return (
    <div>
      {data.map((ele) => {
        return <Card user={ele} />;
      })}
    </div>
  );
};
export default DefaultPropsConcept;
