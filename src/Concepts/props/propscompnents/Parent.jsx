import Child from "./child"

const Parent = ()=>{
    let username ="neelu"
    let email = "neelu@gmail.com"
    return(
        <div id="parent" className="parent">
            <Child name ={username} age={22} email={email}/>
            <Child name ="leela" age={28} email="leela@gmail.com"/>
            <Child name ="mala" age={20} email="mala@gmail.com"/>            

        </div>
    )
}

export default Parent