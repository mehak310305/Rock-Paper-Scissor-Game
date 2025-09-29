let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");// step 1 access choice 
//step 2 event listener that user click on which choice is stored in user choice 
 choices.forEach((choice)=>{
        choice.addEventListener("click",()=>
        {
            let userChoice= choice.getAttribute("id");
            playGame(userChoice);
        });
    });
 //step3  get computer choice 
let genCompChoice=()=>
{
    const options=["rock","paper","scissor"];
    const randomIdx= Math.floor(Math.random()*3);
    return options[randomIdx];

}
//step 4 
let playGame=(userChoice)=>
{
    // console.log("user choice is =",userChoice);
    const compChoice=genCompChoice();
    //  console.log("computer choice is =",compChoice);
     if(userChoice===compChoice){
        drawGame(); 
     }
     else{
        let userWin="true";
        if(userChoice==="rock")
        {
           userWin=  compChoice==="paper"?false: true;
        }
     
     else if(userChoice==="paper"){
      userWin=  compChoice==="scissor"?false: true;
    } 
     else{
         userWin=  compChoice==="rock"?false: true; 
     }
     showWinner(userWin,compChoice,userChoice);
     }
};
//step 5
const showWinner=(userWin,compChoice,userChoice)=>
{
    if (userWin){
            userScore++;
            userScorePara.innerText=userScore; 

        // console.log("You Win ");
        msg.innerText=`You Win!,Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";

    }
    else{
        compScore++;
            compScorePara.innerText=compScore;
        // console.log("You Lose ");
           msg.innerText=`You Lose!, ${compChoice} beats your ${userChoice}`;
             msg.style.backgroundColor="red";
    }
}
const msg=document.querySelector("#msg"); //access msg
 const userScorePara=document.querySelector("#user-score");         //access userscore
const compScorePara=document.querySelector("#computer-score");  
//step 2 
   
// draw game function
const drawGame=()=>{
    // console.log("game was draw");
msg.innerText="Game Was Draw ,Play Again";
msg.style.backgroundColor="orange";
}