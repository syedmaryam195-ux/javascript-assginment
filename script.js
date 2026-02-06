let myNumber = 4;
let myText = "Hey watsapp!";
let isAdmin =  false;
  
console.log(myNumber);
console.log(myText);
console.log(isAdmin);

for (let i = 1 ;   i<= 9; i++) {
    console.log( 'Iteration number ' + i);
}

let addNumbers =( a,b) => a+b;
console.log(addNumbers(5, 10));

let multiplyNumbers = (a,b) => a*b;
console.log(multiplyNumbers(9, 10));

let divideNumbers = (a,b) => a/b;
console.log(divideNumbers(100, 5));

let subtractNumbers = (a,b) => a-b;
console.log(subtractNumbers(100, 5));

let myFruits =[ "Kiwi" , "strawberry" , "grapes" ,"watermelon"];
console.log(myFruits);

myFruits.push("banana");
console.log(myFruits);

let myMarks = 60;
if (myMarks >=80) {
    console.log("A+");
} else if (myMarks >= 70){
    console.log("A");
} else if (myMarks >= 60){
    console.log("B");
} else{
    console.log("Fail");
}
  
let fetchData=() => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const data = "HELLO CUTIESSS!";
            resolve(data);
        }, 2000);
    });
};

fetchData()
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.error("Error fetching data:", error);
    });


    let day =" Monday";
switch ( day) {
    case "Monday" :
        console.log("Today is Monday");
        break;
    case "Tuesday" :
        console.log("Today is Tuesday");
        break;
        default:
            console.log("Today is not Monday or Tuesday");
}


async function fetchDataAsync() {
    try {
        const result = await fetchData();
        console.log(result);
    } catch (error) {
        console.error ("Error fetching data:", error);
    }
}
fetchDataAsync();
         



