const destinations = [
  {
    name: "Roatán",
    type: "Beach",
    image: "images/roatan.jpg",
  },
  {
    name: "Copán Ruins",
    type: "History",
    image: "images/copan.jpg",
  },
  {
    name: "Pico Bonito",
    type: "Nature",
    image: "images/pico-bonito.jpg",
  },
];

function displayDestinations() {
  const container = document.querySelector("#destination-container");

  if (!container) return;

  container.innerHTML = "";

  destinations.forEach((destination) => {
    container.innerHTML += `

<div class="card">

<img
src="${destination.image}"
alt="${destination.name}"
loading="lazy"
>

<h3>${destination.name}</h3>

<p>
Category: ${destination.type}
</p>

<button class="favorite-btn"
data-name="${destination.name}">
Save Favorite
</button>

</div>

`;
  });

  const buttons = document.querySelectorAll(".favorite-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const favorite = button.dataset.name;

      localStorage.setItem("favoriteDestination", favorite);

      showFavorite();
    });
  });
}

function showFavorite() {
  const message = document.querySelector("#favorite-message");

  if (!message) return;

  const favorite = localStorage.getItem("favoriteDestination");

  if (favorite) {
    message.textContent = `Your favorite destination is ${favorite}.`;
  } else {
    message.textContent = `No destination selected yet.`;
  }
}

function handleForm(event) {
  event.preventDefault();

  const name = document.querySelector("#name").value;

  const destination = document.querySelector("#destination").value;

  const result = document.querySelector("#result");

  if (name === "") {
    result.textContent = `Please enter your name.`;
  } else {
    result.textContent = `Thank you ${name}! We hope you enjoy visiting ${destination}.`;
  }
}

displayDestinations();
showFavorite();

const form = document.querySelector("#contact-form");

if (form) {
  form.addEventListener("submit", handleForm);
}
