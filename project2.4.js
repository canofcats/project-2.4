const emblemClue1 = "Eagle";
const emblemClue2 = "Laurel";
const emblemClue3 = 7;

let location = "";

if (emblemClue1 === "Eagle") {
  location = "forum";
} else if (emblemClue1 === "Lion") {
  location = "Colosseum";
} else {
  location = "Villa";
}

if (emblemClue2 === "Laurel" && location === "forum") {
  location = "of Augustus";
} else if (emblemClue2 === "Grapes" || location === "Villa") {
  location = "of Pompey";
}

switch (emblemClue3) {
  case 7:
    location = "North";
    break;
  case 3:
    location = "South";
    break;
  case 9:
    location = "East";
    break;
  case 4:
    location = "West";
    break;
}

//Should come out to Forum of Augustus North if done correctly

//Using === means it is the exact value and not something converted to similar values which is what == does instead.
