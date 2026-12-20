const listSelectPlanets = document.querySelector(
  ".destination__select-planets",
);
// console.log(listSelectPlanets);

const planets = [
  ...document.querySelector(".destination-nav__listPlanets").children,
];
// console.log(planets);

listSelectPlanets.addEventListener("change", (event) => {
  const valueItemSelected = event.target.value;
  // console.log(valueItemSelected);
  planets.forEach((itemPlanets) => {
    const textItemPlanets = itemPlanets.textContent.toLowerCase().trim();
    // console.log(textItemPlanets);
    if (valueItemSelected === textItemPlanets) {
      // console.log(itemPlanets);
    } else {
      itemPlanets.style.display = "none";
    }
    if (valueItemSelected !== textItemPlanets) {
      // console.log(itemPlanets);
    } else {
      itemPlanets.style.display = "block";
    }
  });
});
