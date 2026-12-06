// TASK: Mara's satchel. Items are ids from data/items.js; selection is what the cursor carries.

function addItem(world, itemId) {
  if (world.inventory.includes(itemId)) return false;
  world.inventory.push(itemId);
  world.newItem = itemId;
  pushEvent(world, 'paper');
  return true;
}

function removeItem(world, itemId) {
  const i = world.inventory.indexOf(itemId);
  if (i === -1) return false;
  world.inventory.splice(i, 1);
  if (world.selected === itemId) world.selected = null;
  return true;
}

function hasItem(world, itemId) {
  return world.inventory.includes(itemId);
}

function selectItem(world, itemId) {
  world.selected = world.selected === itemId ? null : itemId;
  if (world.selected) world.newItem = null;
  pushEvent(world, 'click');
}

function clearSelection(world) {
  world.selected = null;
}
