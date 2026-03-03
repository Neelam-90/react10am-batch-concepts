const Card =({data})=>{
    let {username} = data
    return (
        <div>
            <p>{username}</p> 
            {/* all card structure logic */}
        </div>
    )

}
export default Card