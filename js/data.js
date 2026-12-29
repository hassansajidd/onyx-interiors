/* ------------------------------------------------------------------
   ONYX INTERIORS: edit your contact details and gallery here.
   To add your own photo: put it in assets/gallery/ and add a line like
     ['assets/gallery/my-door.jpg', 'Frameless office door'],
   to the right product below.
------------------------------------------------------------------- */
const CONTACT = {
  phone: '0321-0704441',
  international: '923210704441',      // used for call and WhatsApp links
  address: 'G1 Market, Johar Town, Lahore'
};

const PRODUCTS = [
  { id: 'glass-doors', name: 'Glass Doors', group: 'Glass',
    text: 'Frameless, framed and frosted doors for homes, shops and offices.',
    photos: [
      ['1565261949232-3fcc78206c0c', 'Full-height sliding doors'],
      ['1525570665650-76bb26af503d', 'Black framed sliding door'],
      ['1773086481075-cf350f6cc3a7', 'Textured amber glass'] ] },
  { id: 'glass-partitions', name: 'Glass Partitions', group: 'Glass',
    text: 'Divide a room and keep its light, with clear, frosted or black-framed panels.',
    photos: [
      ['1631247869033-a8b88c0be391', 'Black framed corridor partitions'],
      ['1706074740295-d7a79c079562', 'Glass-walled meeting room'],
      ['1637665776507-756bff51d3e7', 'Sliding office partition'] ] },
  { id: 'looking-glass', name: 'Looking Glass', group: 'Glass',
    text: 'Backlit, bevelled and ornate mirrors, cut to the shape you want.',
    photos: [
      ['1784601680693-dcee08d57fbe', 'Backlit oval mirror'],
      ['1606241018160-4985a8ab5dec', 'Ornate gold frames'],
      ['1784653548548-70e91c857b40', 'LED ring mirror'],
      ['1781004667187-d1f862f8fa0b', 'Frameless oval mirror'] ] },
  { id: 'shower-cabins', name: 'Shower Cabins', group: 'Glass',
    text: 'Walk-in screens and enclosed cabins, fitted to your bathroom.',
    photos: [
      ['1771239048293-72abf673adb2', 'Corner shower cabin'],
      ['1771929662486-f793e08f0f16', 'Frameless hinged cabin'],
      ['1797955393312-0fb01ecdd074', 'Walk-in glass screen'],
      ['1797673862480-1c2a74229ccb', 'Black framed cabin'] ] },
  { id: 'terrace-railing', name: 'Terrace Railing', group: 'Glass',
    text: 'Glass railing that keeps the terrace safe and the view open.',
    photos: [
      ['1774685110793-e427dfa87467', 'Terrace with glass railing'],
      ['1762545444269-75ab7fc7cc0a', 'Outdoor steps and deck railing'],
      ['1758862528822-b0094ae44705', 'Clear balcony railing'] ] },
  { id: 'glass-staircase', name: 'Glass Staircase', group: 'Glass',
    text: 'Glass balustrades and steps that let light travel between floors.',
    photos: [
      ['1788170349131-817e857f9e12', 'Glass panels with wooden handrail'],
      ['1781156211420-60a92c98ae2f', 'Spiral glass staircase'],
      ['1793257462635-29c6c560d4a4', 'Wooden steps with glass side'] ] },
  { id: 'corian-vanity', name: 'Corian Vanity', group: 'Surfaces and furniture',
    text: 'Seamless vanity tops and basins, shaped to your wall.',
    photos: [
      ['1756079664354-34944e001f6d', 'Double vanity with lit niche'],
      ['1765745518752-68a289300789', 'Floating vanity, warm wood'],
      ['1792541967082-73a7320d9b45', 'Vanity with oval mirror'] ] },
  { id: 'fancy-wall-lights', name: 'Fancy Wall Lights', group: 'Lighting',
    text: 'Wall lights for lounges, corridors and bedsides.',
    photos: [
      ['1762631817831-c3e7ee1b1467', 'Curved up-and-down light'],
      ['1600867062551-60fca7e0b9c6', 'Linear wall wash'],
      ['1588495403788-a5b767f51f45', 'Ribbed glass wall lamp'] ] },
  { id: 'chandeliers', name: 'Chandeliers', group: 'Lighting',
    text: 'Crystal and brass centrepieces for lounges, halls and dining rooms.',
    photos: [
      ['1509437142917-63dfe86dcbec', 'Candle-arm crystal chandelier'],
      ['1627306411131-358d6d0fd2cb', 'Grand tiered chandelier'],
      ['1774916698992-14e374bfda7f', 'Heritage crystal chandelier'],
      ['1779598602763-6b5f7749e5e6', 'Crystal drops for a high ceiling'] ] },
  { id: 'customize-chandeliers', name: 'Customize Chandeliers', group: 'Lighting',
    text: 'Choose the shape, finish and size, and have it made for your ceiling.',
    photos: [
      ['1598044708958-0bea9df5f736', 'Round crystal ceiling piece'],
      ['1541845657-db7e16cdb80d', 'Crystal ring'],
      ['1776313756958-4fa8e6ed1b49', 'Stairwell crystal cascade'],
      ['1784653547192-e9fb97d433dc', 'Gold globe cluster'] ] },
  { id: 'hanging-lights', name: 'Hanging Lights', group: 'Lighting',
    text: 'Single pendants and clusters for counters, tables and corners.',
    photos: [
      ['1540932239986-30128078f3c5', 'Copper dome pendants'],
      ['1515948725-edac7b5bb0fc', 'Glass globe cluster'],
      ['1568482224714-7843360d588a', 'Slatted cone pendants'],
      ['1636368208791-17b81ed832d2', 'Single copper dome'] ] },
  { id: 'coffee-tables', name: 'Coffee Tables', group: 'Surfaces and furniture',
    text: 'Glass, metal and stone-look tables that anchor the lounge.',
    photos: [
      ['1779218404487-dfd3c9523cb8', 'Hammered drum table'],
      ['1797322733696-3041d8b2d653', 'Gold frame, glass top'],
      ['1792269244087-57f1eb3b714d', 'Nested gold tables'] ] },
  { id: 'consoles', name: 'Consoles', group: 'Surfaces and furniture',
    text: 'Slim statement tables for entrances and corridors.',
    photos: [
      ['1784653549130-67586c49f016', 'Gloss black console'],
      ['1785535573604-62e31f0fd341', 'Wooden console with round mirror'],
      ['1609879938030-31acdeded104', 'Two-tier metal frame console'] ] }
];

/* Shapes offered in "Customize your chandelier" */
const SHAPES = [
  ['Ring', '1541845657-db7e16cdb80d'],
  ['Tiered', '1760865461468-d80681140a63'],
  ['Cascade', '1776313756958-4fa8e6ed1b49'],
  ['Cluster', '1784653547192-e9fb97d433dc']
];
