// One line, spoken by the packet itself: a Yelp review of the human
// who keeps declaring 2am emergencies in the kitchen drawer.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "★☆☆☆☆ Third emergency this week, all declared at 2am. Tonight's was a text " +
  "that just said 'k.' He boiled me, ate me standing up, and replied 'lol.' " +
  "I died for that exchange.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
