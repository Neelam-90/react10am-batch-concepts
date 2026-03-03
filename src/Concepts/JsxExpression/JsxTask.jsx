const JsxTask =()=>{
    let obj = {
        bio : "passionate web developer",
        username :"Neelam Swain",
        age :22,
        gender : 'female',
        imageurl : "https://pixabay.com/images/download/nature-9985148_1920.jpg",
        phone  : 9861013737,
        // adress :{
        //     state : Odisha,
        //     city : Bhubaneswar
        // }

    }

    return (
        <div>
            {
                obj.map((data)=>{
                    return <h1>{data}</h1>
                })
            }
        </div>
    )
}
export default JsxTask;