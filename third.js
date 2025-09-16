
// function account_holder()
// {
//     let balance=100000;


//     function deposit(v)
//     {
//     balance=balance+v;
//     console.log("updated balance:"+balance);
    
//     }

//     function withdraw(v)
//     {
//         if(balance<v)
//         {
//             console.log("Insufficient balance");
            
//         }
//         else{
//             balance=balance-v;
//             console.log("value withdrawn:"+v);
//             console.log("remaining balance:"+balance);
            
            
//         }
//     }

//     function returnbalance()
//     {
//         return balance;
//     }

   

//     return [deposit,withdraw,returnbalance];
// }

//   let [deposit,withdraw,returnbalance]=account_holder();

//   console.log(returnbalance());
  
// deposit(45000);

// withdraw(20000);



function hide(){

    let paishe=200000;

    function paisheaale (v)
    {
        paishe=paishe+v;
        console.log("paishe aale:"+paishe);
        

    }

    function paishegele(v)
    {
        paishe=paishe-v;
        console.log("paishe katale:"+paishe);
        
    }
    function returnpaishe(){
        console.log("paishe:"+paishe);
        
    }
    return [paisheaale,paishegele,returnpaishe]

}

let [paisheaale,paishegele,returnpaishe]=hide();
paisheaale(20000);
paishegele(1);
returnpaishe();
