const listSelectPlanets = document.querySelector(
  ".destination__select-planets",
);
const planets = [
  ...document.querySelector(".destination-nav__listPlanets").children,
];

const inputSearch = document.querySelector(".destination-inputSearch");

export { listSelectPlanets, planets, inputSearch };
