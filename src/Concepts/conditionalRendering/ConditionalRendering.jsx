const ConditionalRendering = ()=>{
    let value =true
    if(value){
        return(
            <div>
                <h1>hello</h1>
            </div>
        )
    }
    else{
        return(
            <div>
                <h1>bye</h1>
            </div>
        )
    }
}
export default ConditionalRendering