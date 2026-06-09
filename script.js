const mybox = document.getElementById(`mybox`);
const moveAmount = 10;
let x = 0;
let y = 0;

document.addEventListener(`keydown`, (e) => {
  mybox.textContent = `🥰`;
  mybox.style.backgroundColor = `tomato`;
});
document.addEventListener(`keyup`, (e) => {
  mybox.textContent = `🤩`;
  mybox.style.backgroundColor = `lightblue`;
});

document.addEventListener(`keydown`, (e) => {
  if (e.key.startsWith(`Arrow`)) {
    event.preventDefault();

    switch (e.key) {
      case `ArrowUp`:
        y -= moveAmount;
        break;
      case `ArrowDown`:
        y += moveAmount;
        break;
      case `ArrowLeft`:
        x -= moveAmount;
        break;
      case `ArrowRight`:
        x += moveAmount;
        break;
    }
    mybox.style.top = `${y}px`;
    mybox.style.left = `${x}px`;
  }
});
