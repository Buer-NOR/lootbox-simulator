// All items available in the lootbox

const lootPool = [
  {
    name: "Grenade",
    rarity: "Common",
    value: 10,
    image: "images/grenade.png",
  },
  {
    name: "Pistol",
    rarity: "Common",
    value: 15,
    image: "images/pistol.png",
  },
  {
    name: "Spear",
    rarity: "Common",
    value: 20,
    image: "images/spear.png",
  },
  {
    name: "Hammer",
    rarity: "Common",
    value: 20,
    image: "images/hammer.png",
  },
  {
    name: "Ion Rifle",
    rarity: "Common",
    value: 25,
    image: "images/ion-rifle.png",
  },
  {
    name: "Laser Blaster",
    rarity: "Rare",
    value: 50,
    image: "images/laser-blaster.png",
  },
  {
    name: "Photon Torpedo",
    rarity: "Rare",
    value: 70,
    image: "images/photon-torpedo.png",
  },
  {
    name: "Plasma Cannon",
    rarity: "Rare",
    value: 80,
    image: "images/plasma-cannon.png",
  },
  {
    name: "Pulse Rifle",
    rarity: "Legendary",
    value: 100,
    image: "images/pulse-rifle.png",
  },
  {
    name: "Sonic Blaster",
    rarity: "Legendary",
    value: 200,
    image: "images/sonic-blaster.png",
  },
];

// Users inventory and how many chests opened + total inventory gold value
let inventory = [];
let chestCount = 0;
let totalGold = 0;

// Referencing id's in index document
const openButton = document.getElementById("open-btn");
const lastDrop = document.getElementById("last-drop");
const chestCountElement = document.getElementById("chest-count");
const totalGoldElement = document.getElementById("total-gold");

// Function that decides drop rarity and item
function getRandomItem() {
  const roll = Math.random();
  let chosenRarity;
  if (roll < 0.65) {
    chosenRarity = "Common";
  } else if (roll < 0.9) {
    chosenRarity = "Rare";
  } else {
    chosenRarity = "Legendary";
  }

  const matchingItems = [];

  for (const item of lootPool) {
    if (item.rarity === chosenRarity) {
      matchingItems.push(item);
    }
  }

  const randomIndex = Math.floor(Math.random() * matchingItems.length);

  return matchingItems[randomIndex];
}
