import fs from "fs";

const SAVE_FILE = "pet.json";

function loadPet() {
  if (fs.existsSync(SAVE_FILE)) {
    const text = fs.readFileSync(SAVE_FILE, "utf-8");
    return JSON.parse(text);
  } else {
    return { health: 100, runs: 0 };
  }
}

function savePet(pet) {
  fs.writeFileSync(SAVE_FILE, JSON.stringify(pet, null, 2));
}

const pet = loadPet();
pet.runs += 1;
pet.health = Math.max(0, pet.health - 1);
savePet(pet);

console.log(`Run #${pet.runs} — Health: ${pet.health}`);

