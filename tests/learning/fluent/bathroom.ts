import { EntryHall } from "./entry_hall.ts";

export class Bathroom {
  readonly name: string;

  constructor(name: string) {
    this.name = name;
    console.log(`Navstevnik ${name} vstoupil na toaletu`);
  }

  returnEntryhall() {
    console.log(`${this.name} se vraci do vstupni haly`);
    return new EntryHall(this.name);
  }

  washHands(): this {
    console.log(`Navstevnik ${this.name} si umyl/a ruce`);
    return this;
  }
}
