import Card from "./propstaskcomponents/Card";

const PropTaskHome = ()=>{
    const developers = [
        {
            username : "neelam_swain",
            age : 22,
            email:"neelam@23gmail.com",
            phoneNo : "376874654",
            gender: "Female",
            designation : "developer"
        }
    ];
    return(
        <div>
            {developers.map((dev)=>{
                return(
                    <Card data = {dev}/>
                )
            })}
        </div>
    )
}
export default PropTaskHome