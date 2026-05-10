// var arr = [
//     [0,1,2,3]
//     [1,0,1,2]
//     [2,1,0,1]
// ]

// document.write("<h1>"+ arr + "</h1>")





// var arr = []
// for(i = 1; i<=10;i++){
//     document.write(i+"</br>")
// }


// Assignment 1

// var arr = ["apple","banana","mango","orange","strawberry"];
// for(var i = 0 ; i < arr.length ; i++){
//     document.write(arr[i]+"<br/>")
// }

// for(var j = 0 ; j < arr.length ; j++){
//     document.write("Element at index" +j +" is : " +arr[j]+"<br/>");
// }

// document.write("Counting")
// for(var i = 1 ; i <= 15;i++ ){
//    document.write(i+" , ")
// }

// document.write("Reverse counting")
// for(var i = 15 ; i >= 1;i--){
//    document.write(i+" , ")
// }

// document.write("Odd Numbers")
// for(var i = 1 ; i <=20 ; i=i+2){
//     document.write(i+" , ")
// }


// document.write("Series")
// for(var i = 1 ; i <=20 ; i=i+2){
//     document.write(i+" k, ")
// }







// var smitcourse = ["web","cco","ccna","GD"]
// var userinput = prompt("Enter value of Search")
// var founditem = false
// var foundindex =0

// for(var i=0;i<smitcourse.length;i++){
//     if(userinput==smitcourse[i]){
//         founditem=true
//         foundindex= i
//         break
//     }
// }    
// if(founditem=true){
//     document.write("Find Element in Array Index Number : "+foundindex+"<br/>")
// }
// else{
//     document.write("item not found"+"<br/>")
// }




// //find largest Number

// var arr = ["24","53","78","91","12"]
// var largestnumber = arr[0]

// for(var i=0;i<arr.length;i++){
//     if(largestnumber<arr[i]){
//         largestnumber=arr[i]
//     }
// }
// document.write("Largest Number is : "+largestnumber+"<br/>")





// // find small Number

// var arr = ["24","53","78","91","12"]
// var largestnumber = arr[0]

// for(var i=0;i<arr.length;i++){
//     if(largestnumber > arr[i]){
//         largestnumber=arr[i]
//     }
// }
// document.write("Small Number is : "+largestnumber)





// for(var i = 5 ; i < 100 ; i=i+5){
//     document.write(i+",")
// }




// table 
var tablenumber = +prompt("Enter table number")
var time = +prompt("Enter number : ")

for(var i=1;i<=time;i++){
    document.write(tablenumber+" x "+ i + " = "+tablenumber*i+"<br/>")
}