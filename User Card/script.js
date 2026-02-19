const divElement = document.querySelector(".cardContainer");

// function data(id) {
//   const request = new XMLHttpRequest();

//   request.open("GET", `https://dummyjson.com/users/${id}`);
//   request.send();
//   request.addEventListener("load", function () {
//     const data = JSON.parse(request.responseText);
//     console.log(data);

//     displayUser(data, "afterbegin", "other");
//   });

//   function displayUser(data, pos, className = "") {
//     const card = `<div class="userCard ${className}">
//     <img src=${data.image} alt="Profile Image"/>
//         <h3>${data.firstName}</h3>
//         <h3>${data.lastName}</h3>
//         <h3>${data.phone}</h3>
//         <h3>${data.address.country}</h3>
//         <p class="Email">${data.email}</p>
//         <button class="Btn">View Profile</button>
//         </div>`;

//     divElement.insertAdjacentHTML(pos, card);
//   }
// }

// for (let i = 1; i <= 30; i++) {
//   data(i);
// }

// Using async:

async function data(id) {
  // try{
  const response = await fetch(`https://dummyjson.com/users/${id}`)
  const data1 = await response.json();
  displayUser(data1, "afterbegin", "other");
  // }

  // catch(err){
  //     console.error(err);
  // }
  
  // Using Fetch:

  // fetch(`https://dummyjson.com/users/${id}`)
  //   .then((response) => {
  //     if (!response.ok) {
  //       throw new Error("Arman padh le or ankit tu bhi kuch kr le");
  //     }
  //     return response.json();
  //   })
  //   .then((data1) => displayUser(data1, "afterbegin", "other"))
  //   .catch((err) => {
  //     console.error(err);
  //   });

  // displayUser(data, "afterbegin", 'other');
}

function displayUser(data, pos, className = "") {
  const card = `<div class="userCard ${className}">
    <img src=${data.image} alt="Profile Image"/>
        <h3>${data.firstName}</h3>
        <h3>${data.lastName}</h3>
        <h3>${data.phone}</h3>
        <h3>${data.address.country}</h3>
        <p class="Email">${data.email}</p>
        <button class="Btn">View Profile</button>
        </div>`;

  divElement.insertAdjacentHTML(pos, card);
}
// data(0);
data(1);
data(2);
