const form = document.querySelector("#shelterForm");
const input = document.querySelector("#catName");
const list = document.querySelector("#cats");

form.addEventListener("submit", function (event) {
  // Stops the HTML element <form> default behavior
  event.preventDefault();

  // Extracts the submitted value via ".value" property
  const catName = input.value;

  // Create a new HTML element <li>
  const newLi = document.createElement("li");
  newLi.innerText = catName;

  // Appends the HTML element <li> as a child of the HTML element <ul>
  list.append(newLi);

  // Resets the ".value" property of the HTML element <input> to an empty string
  input.value = "";
});
