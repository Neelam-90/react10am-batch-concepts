const JsxExpression = ()=>{
    // jsx expression is used to access the js variables inside the jsx | html 
    // syntax --> {}
    //! Note : Inside the jsx expression ..it is not possible to declare a variable but intialization is possible 
    let username = "sundari"
    //! how to use jsx function :
    let demo =()=>{
        console.log(demo)
    }

    let is_active = true; 
    let arr = ["sheela", "mala", "heela", "neela"]
    return (
        <div>
            {/* <h1>{username}</h1>
            {username = "leela"}
            <br />
            {username}  */}
            <button onClick={demo}>Demo</button>
            {
                is_active?<h1>i am safe</h1> : <h1>i am dead</h1>
            }
            <h1>{arr[0]}</h1>

            <hr />

            {
                arr.map((data)=>{
                    return <h1>{data}</h1>
                })
            }
            <hr />
            {
                arr.map((name, index)=>{
                    return <h1 key={index}>{name}</h1>
                })
            }
        </div>
    )
}
export default JsxExpression