const cl=console.log;

function snackBar(msg,icon){
    Swal.fire({
        title:msg,
        icon:icon,
        timer:3000
    })
}
//API Call: Async JS : Non-Blocking Nature
function hrcall(){
    setTimeout(() => {
        let success=Math.random()>=.2;
        if(success){
            cl('Candidate is shortlisted for 1st round. ')
            firstRound()
        }else{
            cl('Looking for a candidate')
        }
    }, 1000);
}

function firstRound(){
     setTimeout(() => {
        let success=Math.random()>=.2;
        if(success){
            cl('Candidate is shortlisted for 2st round. ')
            secondRound()
        }else{
            cl('Candidate is very poor in basics')
        }
     }, 900);
}

function secondRound(){
     setTimeout(() => {
        let success=Math.random()>=.2;
        if(success){
            cl('Candidate is shortlisted for 3rd round.')
            thirdRound()
        }else{
            cl('Candidate is not able to write the code')
        }
     }, 800);
}


function thirdRound(){
     setTimeout(() => {
        let success=Math.random()>=.2;
        if(success){
            snackBar('Congratulation your are selected for this role', 'success')
        }else{
            cl('Candidate is not able to explain her project')
        }
     }, 700);
}



hrcall()