// TASK: the five inventory items of THE LAST POSTMARK. Pure data — the HUD draws each icon
// by id, and the puzzle rules refer to items only by these ids.

const ITEMS = {
  torn_letter: {
    id: 'torn_letter',
    name: 'Torn Letter',
    blurb: 'A letter torn across the address. Only “…NORTH” of it can still be read.',
  },
  brass_postmark: {
    id: 'brass_postmark',
    name: 'Brass Postmark',
    blurb: 'A heavy old postmark stamp. Its face is a lighthouse over three waves.',
  },
  address_scrap: {
    id: 'address_scrap',
    name: 'Address Scrap',
    blurb: 'A corner of envelope fished from the sorting desk: “…NORTH PIER”, in faded ink.',
  },
  brass_key: {
    id: 'brass_key',
    name: 'Brass Key',
    blurb: 'The key to the locked mail slot. Elias kept it forty years.',
  },
  last_letter: {
    id: 'last_letter',
    name: 'The Last Letter',
    blurb: 'Greyhaven’s last letter, stamped and gone into the slot before the storm.',
  },
};

const START_INVENTORY = ['torn_letter', 'brass_postmark'];
