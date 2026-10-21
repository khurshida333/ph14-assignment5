//    const bd = document.getElementById('bd');
//    const allH2 = document.getElementsByTagName('h2');
//    const ph = document.getElementsByClassName('ph');

const bd = document.querySelector("#bd");
const ph = document.querySelectorAll(".ph");
const allInp = document.querySelectorAll("input");
const h2Elems = document.querySelectorAll("h2");
const img = document.querySelector("#img");

console.log(bd);
console.log(ph);
console.log(allInp);
console.log(h2Elems);
console.log(img);

console.log(bd.textContent);
console.log(bd.innerHTML);
console.log(bd.innerText);

// bd.textContent = 'Hi, Dhaka.';
bd.innerHTML = '<span style="color: red;">Hi, Dhaka.</span>';

console.log(bd.getAttribute("class"));
console.log(img.getAttribute("src"));
img.setAttribute(
  "src",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZ4F0CAwtJUGXaJ6gnXbfj6vAPVBmrZSlVtPSgWzu0_g&s=10",
);

img.removeAttribute("alt");
console.log(img.hasAttribute("alt"));

//style modify
img.style.height = "300px";
img.style.width = "300px";

img.classList.add("box");
img.classList.remove("box");

img.classList.toggle("box");

//event listener
const clickBtn = document.getElementById("click-btn");

//sysnteax: document.addEventListener(evenTime, function(){});

clickBtn.addEventListener("click", function () {
  alert("Button clicked!");
  img.src =
    "https://media.istockphoto.com/id/610041376/photo/beautiful-sunrise-over-the-sea.jpg?s=612x612&w=0&k=20&c=R3Tcc6HKc1ixPrBc7qXvXFCicm8jLMMlT99MfmchLNA=";
});

const myInp = document.getElementById("my-inp");

// myInp.addEventListener('input', function(){
//     console.log(myInp.value);
// });

myInp.addEventListener("keypress", (event) => {
  console.log(myInp.value);
  console.log(event.target);
  console.log(event.type);

  event.target.style.color = "red";

  const inputValue = event.target.value;
  localStorage.setItem("inputValue", inputValue);
  document.getElementById("message").innerText = `You typed: ${inputValue}`;
});

console.log(window.innerHeight);
console.log(location.href);

const reload = document.querySelector("#reload");
reload.addEventListener("click", function () {
  location.reload();
});

const timeoutId = setTimeout(() => {
  console.log("Hi");
}, 3000);

clearTimeout(timeoutId);
console.log("c");

let count = 0;
// syntax
// setInterval(fn, delay in ms)
const intervalId = setInterval(() => {
  count++;
  console.log(`Interval executed ${count} times`);
  if (count === 5) {
    clearInterval(intervalId);
  }
}, 1000);
console.log(count);

setInterval(() => {
  let date = new Date();
  let time = date.toLocaleTimeString();
  console.log(time);
}, 1000);

// localStorage.setItem("location", "Dhaka")
// localStorage.setItem("age", "25")
// sessionStorage.setItem("street", "123 Main St")

const getLocationData = localStorage.getItem("location");
const getAgeData = localStorage.getItem("age");
const getStreetData = sessionStorage.getItem("street");

console.log(getLocationData);
console.log(getAgeData);
console.log(getStreetData);

const myLocation = document.getElementById("location");
const age = document.getElementById("age");
const street = document.getElementById("street");

myLocation.innerText = `Location: ${getLocationData}`;
age.innerText = `Age: ${getAgeData}`;
street.innerText = `Street: ${getStreetData}`;

localStorage.removeItem("age");

const inputValue = localStorage.getItem("inputValue");
document.getElementById("message").innerText = `You typed: ${inputValue}`;

// Promise & Fetch API
const promise = new Promise((resolve, reject) => {
  let success = true;
  if (success) {
    resolve("Promise resolved successfully");
  } else {
    reject("Promise rejected");
  }
});
promise
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });

const fetchUsers = () => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        const usersContainer = document.getElementById("users");
        
        // Clear any existing content
        usersContainer.innerHTML = "";

        // Loop through each user and create a card
        data.forEach((user) => {
          const userCard = `
            <div class="bg-white p-4 rounded-lg shadow border border-gray-200">
              <h2 class="text-lg font-bold text-gray-800">${user.name}</h2>
              <p class="text-sm text-gray-600">@${user.username}</p>
              <p class="text-sm text-blue-600 mt-2">${user.email}</p>
              <p class="text-xs text-gray-500 mt-1">${user.address.city}</p>
            </div>
          `;
          usersContainer.innerHTML += userCard;
        });
      })
      .catch((err) => {
        console.log("Error fetching users:", err);
      });
  };

  fetchUsers();