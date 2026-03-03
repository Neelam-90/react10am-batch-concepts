const Child =(props)=>{
    console.log(props)
    return(
        <div>
            <h1>{props.name}</h1>
            <h2>{props.age}</h2>
            <h2>{props.email}</h2>
            <hr />
        </div>
    )
}
export default Child