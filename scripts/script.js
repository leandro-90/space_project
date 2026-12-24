import {
  listSelectPlanets,
  planets,
  inputSearch,
} from "./components/Constants.js";

inputSearch.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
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

inputSearch.addEventListener("input", () => {
  if (inputSearch.value === "") {
    planets.forEach((itemPlanets) => {
      itemPlanets.style.display = "";
    });
  }
});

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
