



function hello()
{
    let number=20
    function hii()
    {
        console.log(number++);
        
    }
    return hii;
}

let fun=hello();
fun();
fun();
fun();