const listSelectPlanets = document.querySelector(
  ".destination__select-planets",
);
const planets = [
  ...document.querySelector(".destination-nav__listPlanets").children,
];
const inputSearch = document.querySelector(".destination-inputSearch");

listSelectPlanets.addEventListener("change", (event) => {
  const valueItemSelected = event.target.value;
  planets.forEach((itemPlanets) => {
    const textItemPlanets = itemPlanets.textContent.toLowerCase().trim();
    if (valueItemSelected !== textItemPlanets) {
      itemPlanets.style.display = "none";
    } else {
      itemPlanets.style.display = "flex";
    }
    if (valueItemSelected === "all types") {
      itemPlanets.style.display = "";
    }
  });
});

inputSearch.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    console.log("Telca Enter pressionada!");
    const inputSearchValue = inputSearch.value;
    planets.forEach((itemPlanets) => {
      const textItemPlanets = itemPlanets.textContent.toLowerCase().trim();
      if (inputSearchValue !== textItemPlanets) {
        // console.log(itemPlanets);
        itemPlanets.style.display = "none";
      } else {
        itemPlanets.style.display = "flex";
      }
    });
  }
});
