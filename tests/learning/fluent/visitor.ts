import { EntryHall } from "./entry_hall.ts";
import { SecondFloor } from "./second_floor.ts";

new EntryHall("Jan Novak")
  .entryBathroom()
  .returnEntryhall()
  .entryBathroom()
  .returnEntryhall()
  .askReceptionistQuestion("Jak se mate?")
  .askReceptionistQuestion("Proc neodpovidate?")
  .entryBathroom()
  .washHands()
  .returnEntryhall();

async function main() {
  const marie = new EntryHall("Marie Dlouha");
  await marie
    .takeElevatorToSecondFloor()
    .then((secondFloor) => secondFloor.lookAround(5))
    .then((secondFloor) => secondFloor.returnToEntryHallByElevator())
    .then((entryHall) => entryHall.askReceptionistQuestion("Funfuje vytah?"));
}
main();
