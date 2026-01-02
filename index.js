const fs = require("fs");

function readData() {
  return JSON.parse(fs.readFileSync("./data.json", "utf8"));
}

function writeData(data) {
  fs.writeFileSync("./data.json", JSON.stringify(data, null, 2));
}

function createItem(item) {
  const data = readData();
  data.push(item);
  writeData(data);
  console.log("Created:", item);
}

function getItems() {
  console.log("All items:", readData());
}

function updateItem(id, price) {
  const data = readData();
  const item = data.find(i => i.id === id);
  if (item) {
    item.price = price;
    writeData(data);
    console.log("Updated:", item);
  }
}

function deleteItem(id) {
  const data = readData().filter(i => i.id !== id);
  writeData(data);
  console.log("Deleted item id:", id);
}

// CRUD operations
createItem({ id: 3, name: "Pencil", price: 5 });
getItems();
updateItem(1, 15);
deleteItem(2);
