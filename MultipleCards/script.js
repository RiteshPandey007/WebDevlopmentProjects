// var h = document.querySelector("h1");
// h.innerHTML = "Good Bye";

let main = document.getElementById("main");
// main.innerHTML = "GoodBye"
// main.innerHTML =`<h1>GoodBye</h1>`;
let arr =[ "1.jpg","2.jpg","3.jpg","4.png","7.jpg","6.jpg"];
let s = "";
for(let i=1; i<=55;i++){
    let r = Math.floor(Math.random()*arr.length);
    s += `<div class="card">
    <img src=${arr[r]}></div>`;
    }
    main.innerHTML =s;