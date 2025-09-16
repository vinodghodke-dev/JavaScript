

function  counter()
{
    let num=10;


    function demo()
    {
        console.log(num++);
    }
    return demo;
}

let inner=counter();
inner();
inner();
inner();


