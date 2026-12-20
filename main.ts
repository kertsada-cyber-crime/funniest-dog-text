import { mkdirSync, writeFileSync } from "node:fs";

// The funniest text my dog would send me if it had a phone.
// One line, 98 characters: the dog buries the car keys so nobody can
// drive it to the vet — sabotage reframed as a rescue, in the dog's
// own proud, guilty voice.
const TEXT =
  "i buried your car keys in the backyard so we can't go to the vet. you're welcome. i saved us both.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
