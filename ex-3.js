//Exercise #3
let getJohnProfile = () => {
  return new Promise(function (resolve) {
    setTimeout(
      () =>
        resolve({
          name: "John",
          age: 20,
          hobbies: ["Coding", "Football"],
        }),
      1000
    );
  });
};

let getJohnOrders = () => {
  return new Promise(function (resolve) {
    setTimeout(
      () =>
        resolve([
          {
            orderId: "001",
            items: ["apple", "banana"],
          },
          {
            orderId: "002",
            items: ["orange", "itim"],
          },
        ]),
      1500
    );
  });
};

// Start coding here

// Function for display JohnProfile
const displayJohnProfile = (data) => {
  console.log(data);
};

// Function for display JohnOrders
const displayJohnOrders = (data) => {
  console.log(data);
};

// This is Chaining Promises
getJohnProfile()
  .then(displayJohnProfile)
  .then(getJohnOrders)
  .then(displayJohnOrders)

