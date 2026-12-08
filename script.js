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

// Users inventory and how many boxes opened + total inventory gold value
let inventory = [];
let boxCount = 0;
let totalGold = 0;

// Referencing id's in index document
const openButton = document.getElementById("open-btn");
const lastDrop = document.getElementById("last-drop");
const boxCountDisplay = document.getElementById("box-count");
const totalGoldDisplay = document.getElementById("total-gold");
const inventoryList = document.getElementById("inventory-list");
const filterAllBtn = document.getElementById("filter-all");
const filterCommonBtn = document.getElementById("filter-common");
const filterRareBtn = document.getElementById("filter-rare");
const filterLegendaryBtn = document.getElementById("filter-legendary");
const deleteInventoryBtn = document.getElementById("delete-inventory");
// Function that decides drop rarity and item
function getRandomItem() {
  const roll = Math.random();

  let chosenRarity;
  //   If/else to check if random roll is below 0.65 or below 0.9, if not it is a legendary drop
  if (roll < 0.65) {
    chosenRarity = "Common";
  } else if (roll < 0.9) {
    chosenRarity = "Rare";
  } else {
    chosenRarity = "Legendary";
  }

  const matchingItems = [];
  // For of loop to make an array of all item with chosenRarity
  for (const item of lootPool) {
    if (item.rarity === chosenRarity) {
      matchingItems.push(item);
    }
  }

  // Choosing a random item from the new matchingItems array
  const randomIndex = Math.floor(Math.random() * matchingItems.length);
  return matchingItems[randomIndex];
}

// Function for opening a lootbox
function openLootbox() {
  const droppedItem = getRandomItem(); // Gets a random item from the getRandomItem function
  inventory.push(droppedItem); // Pushes the item to users inventory
  boxCount++; // Adds 1 to number of boxes opened
  totalGold += droppedItem.value; // Adds the value of the item to total gold
  boxCountDisplay.textContent = boxCount;
  totalGoldDisplay.textContent = totalGold;

  //creating a image element
  const img = document.createElement("img");
  img.src = droppedItem.image;
  img.alt = droppedItem.name;

  //creating a h3 element
  const title = document.createElement("h3");
  title.textContent = droppedItem.name;

  //Creating a p (info) element
  const info = document.createElement("p");
  info.textContent = `${droppedItem.rarity} - ${droppedItem.value} gold`;

  // Replace content inside lastDrop with new img, title and info
  lastDrop.replaceChildren(img, title, info);

  // Add rarity class
  lastDrop.classList.remove("common", "rare", "legendary"); // starts with removing any old rarity classes
  lastDrop.classList.add(droppedItem.rarity.toLowerCase());

  // Show a list of users inventory
  renderInventory();
}

// Function for making a inventory list
function renderInventory(filterRarity = "All") {
  inventoryList.replaceChildren();

  // Array of items to show when using filter buttons
  let itemToShow = [];

  // Filter
  if (filterRarity === "All") {
    itemToShow = inventory;
  } else {
    for (const item of inventory) {
      if (item.rarity === filterRarity) {
        itemToShow.push(item);
      }
    }
  }

  for (const item of itemToShow) {
    // For of loop for the new array made up of items dropped from lootboxes

    // Creating a card with item-card and items rarity as classes
    const card = document.createElement("div");
    card.classList.add("item-card");
    card.classList.add(item.rarity.toLowerCase());

    // Creating a img, h4 and p element
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    const title = document.createElement("h4");
    title.textContent = item.name;
    const info = document.createElement("p");
    info.textContent = `${item.rarity} - ${item.value} gold`;

    card.append(img, title, info);
    inventoryList.append(card);
  }
}

// Function to delete users inventory
function deleteInventory() {
  inventory = [];
  totalGold = 0;
  totalGoldDisplay.textContent = totalGold;
  renderInventory();
}

// Runs openLootbox when Open Lootbox button is clicked
openButton.addEventListener("click", openLootbox);

// Delete inventory button
deleteInventoryBtn.addEventListener("click", deleteInventory);

// Listener for filter buttons
filterAllBtn.addEventListener("click", () => renderInventory("All"));
filterCommonBtn.addEventListener("click", () => renderInventory("Common"));
filterRareBtn.addEventListener("click", () => renderInventory("Rare"));
filterLegendaryBtn.addEventListener("click", () =>
  renderInventory("Legendary"),
);
