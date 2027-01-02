/* Let's English — scene specs: cover + three illustrations per chapter. */
window.HEKAYA_SCENES = {
  'a1-1:cover': { p: 'sea', els: ['waves', 'ship', 'clouds'] },
  'a1-1:0': [{ p: 'rain', els: ['rain', 'waves', 'ship'] }, { p: 'night', els: ['stars', 'moon', 'waves', 'ship'] }, { p: 'sea', els: ['waves', 'p1', 'boat'] }],
  'a1-1:1': [{ p: 'sea', els: ['waves', 'p1', 'palm'] }, { p: 'day', els: ['tree', 'river', 'p1'] }, { p: 'day', els: ['house', 'tree', 'p2'] }],
  'a1-1:2': [{ p: 'day', els: ['p1', 'p2', 'tree'] }, { p: 'warm', els: ['boat', 'p1', 'p2'] }, { p: 'dusk', els: ['sunlow', 'ship', 'p1', 'p2'] }],

  'a1-2:cover': { p: 'day', els: ['castle', 'p1', 'p2'] },
  'a1-2:0': [{ p: 'day', els: ['castle', 'p1'] }, { p: 'indoor', els: ['window', 'table', 'p1'] }, { p: 'day', els: ['castle', 'p2', 'p3'] }],
  'a1-2:1': [{ p: 'indoor', els: ['table', 'desk', 'p1', 'p2'] }, { p: 'warm', els: ['window', 'p1', 'p2'] }, { p: 'day', els: ['castle', 'p2'] }],
  'a1-2:2': [{ p: 'day', els: ['road', 'p1', 'house'] }, { p: 'indoor', els: ['bed', 'p2', 'window'] }, { p: 'dusk', els: ['castle', 'p1', 'p2'] }],

  'a1-3:cover': { p: 'sea', els: ['waves', 'ship', 'clouds'] },
  'a1-3:0': [{ p: 'indoor', els: ['table', 'letter', 'window'] }, { p: 'night', els: ['stars', 'window', 'p1'] }, { p: 'warm', els: ['table', 'letter', 'p1'] }],
  'a1-3:1': [{ p: 'sea', els: ['waves', 'ship', 'p1'] }, { p: 'sea', els: ['waves', 'ship', 'p2', 'p3'] }, { p: 'night', els: ['stars', 'ship', 'p1'] }],
  'a1-3:2': [{ p: 'day', els: ['palm', 'p1', 'p2'] }, { p: 'day', els: ['tree', 'p1', 'p3'] }, { p: 'warm', els: ['table', 'p1', 'p2'] }],

  'a1-4:cover': { p: 'day', els: ['tree', 'flowers', 'p1'] },
  'a1-4:0': [{ p: 'day', els: ['tree', 'p1'] }, { p: 'day', els: ['tree', 'p2'] }, { p: 'under', els: ['cave', 'p1'] }],
  'a1-4:1': [{ p: 'indoor', els: ['table', 'letter', 'p1'] }, { p: 'warm', els: ['window', 'p1'] }, { p: 'cool', els: ['flowers', 'p1', 'p2'] }],
  'a1-4:2': [{ p: 'cool', els: ['flowers', 'cat', 'p1'] }, { p: 'warm', els: ['castle', 'p1', 'p2'] }, { p: 'day', els: ['tree', 'p1', 'flowers'] }],

  'a2-1:cover': { p: 'night', els: ['city', 'snow', 'window'] },
  'a2-1:0': [{ p: 'indoor', els: ['window', 'table', 'letter'] }, { p: 'indoor', els: ['table', 'p1', 'p2'] }, { p: 'indoor', els: ['window', 'p1'] }],
  'a2-1:1': [{ p: 'indoor', els: ['table', 'p1', 'window'] }, { p: 'day', els: ['city', 'p1', 'p2'] }, { p: 'day', els: ['city', 'p2', 'p3'] }],
  'a2-1:2': [{ p: 'night', els: ['city', 'p1', 'p2'] }, { p: 'indoor', els: ['table', 'p1', 'p2'] }, { p: 'dawn', els: ['sunlow', 'city', 'p1'] }],

  'a2-2:cover': { p: 'sea', els: ['waves', 'ship', 'clouds'] },
  'a2-2:0': [{ p: 'indoor', els: ['window', 'table', 'p1', 'p2'] }, { p: 'night', els: ['city', 'p1', 'p2'] }, { p: 'sea', els: ['waves', 'ship', 'p1'] }],
  'a2-2:1': [{ p: 'day', els: ['train', 'hills', 'p1'] }, { p: 'day', els: ['tree', 'river', 'p1', 'p2'] }, { p: 'sea', els: ['waves', 'boat', 'p1'] }],
  'a2-2:2': [{ p: 'day', els: ['city', 'p1', 'p2'] }, { p: 'indoor', els: ['table', 'letter', 'p1'] }, { p: 'warm', els: ['window', 'p1', 'p2'] }],

  'a2-3:cover': { p: 'under', els: ['cave', 'p1'] },
  'a2-3:0': [{ p: 'indoor', els: ['shelf', 'books', 'p1'] }, { p: 'warm', els: ['desk', 'letter', 'p1'] }, { p: 'cool', els: ['hills', 'p1', 'p2'] }],
  'a2-3:1': [{ p: 'under', els: ['cave', 'p1', 'p2'] }, { p: 'under', els: ['reef', 'fish', 'p1'] }, { p: 'under', els: ['waves', 'boat', 'p1'] }],
  'a2-3:2': [{ p: 'under', els: ['cave', 'p1', 'p2'] }, { p: 'dusk', els: ['sunlow', 'hills', 'p1'] }, { p: 'warm', els: ['table', 'letter', 'p1', 'p2'] }],

  'a2-4:cover': { p: 'day', els: ['city', 'p1', 'p2'] },
  'a2-4:0': [{ p: 'dusk', els: ['city', 'sunlow', 'p1'] }, { p: 'night', els: ['stars', 'city', 'p1'] }, { p: 'night', els: ['moon', 'p1', 'p2'] }],
  'a2-4:1': [{ p: 'night', els: ['city', 'window', 'p1'] }, { p: 'warm', els: ['window', 'p1', 'p2'] }, { p: 'night', els: ['stars', 'city', 'p2'] }],
  'a2-4:2': [{ p: 'night', els: ['snow', 'city', 'p1'] }, { p: 'dawn', els: ['sunlow', 'city', 'p1', 'p2'] }, { p: 'day', els: ['city', 'flowers', 'p1', 'p2'] }],

  'b1-1:cover': { p: 'day', els: ['house', 'tree', 'p1'] },
  'b1-1:0': [{ p: 'warm', els: ['window', 'table', 'p1'] }, { p: 'day', els: ['school', 'p1', 'p2'] }, { p: 'indoor', els: ['bed', 'p1', 'window'] }],
  'b1-1:1': [{ p: 'indoor', els: ['table', 'jars', 'p1'] }, { p: 'day', els: ['road', 'p1'] }, { p: 'rain', els: ['rain', 'road', 'p1'] }],
  'b1-1:2': [{ p: 'day', els: ['house', 'p1'] }, { p: 'warm', els: ['desk', 'letter', 'p1'] }, { p: 'dawn', els: ['sunlow', 'house', 'p1', 'p2'] }],

  'b1-2:cover': { p: 'night', els: ['city', 'window', 'p1'] },
  'b1-2:0': [{ p: 'indoor', els: ['window', 'table', 'p1', 'p2'] }, { p: 'night', els: ['city', 'p1'] }, { p: 'indoor', els: ['desk', 'window', 'p1'] }],
  'b1-2:1': [{ p: 'night', els: ['city', 'tree', 'p1', 'p2'] }, { p: 'indoor', els: ['bed', 'window', 'p1'] }, { p: 'indoor', els: ['window', 'p1', 'p2'] }],
  'b1-2:2': [{ p: 'indoor', els: ['bed', 'window', 'p1'] }, { p: 'night', els: ['city', 'p1', 'p2'] }, { p: 'dawn', els: ['sunlow', 'city', 'p1'] }],

  'b1-3:cover': { p: 'night', els: ['city', 'snow', 'p1'] },
  'b1-3:0': [{ p: 'indoor', els: ['desk', 'window', 'p1'] }, { p: 'night', els: ['city', 'snow', 'p1'] }, { p: 'indoor', els: ['window', 'p1', 'p2'] }],
  'b1-3:1': [{ p: 'warm', els: ['window', 'table', 'p1', 'p2'] }, { p: 'night', els: ['stars', 'city', 'p1'] }, { p: 'indoor', els: ['bed', 'window', 'p1'] }],
  'b1-3:2': [{ p: 'day', els: ['snow', 'city', 'p1', 'p2'] }, { p: 'warm', els: ['table', 'p1', 'p2'] }, { p: 'day', els: ['flowers', 'p1', 'p2'] }],

  'b1-4:cover': { p: 'night', els: ['stars', 'hills', 'p1'] },
  'b1-4:0': [{ p: 'indoor', els: ['desk', 'p1', 'p2'] }, { p: 'cool', els: ['hills', 'p1'] }, { p: 'night', els: ['stars', 'moon', 'p1'] }],
  'b1-4:1': [{ p: 'day', els: ['flowers', 'tree', 'p1', 'p2'] }, { p: 'day', els: ['tree', 'p1'] }, { p: 'night', els: ['stars', 'hills', 'p1'] }],
  'b1-4:2': [{ p: 'under', els: ['cave', 'p1', 'p2'] }, { p: 'under', els: ['cave', 'p1'] }, { p: 'dusk', els: ['sunlow', 'hills', 'p1'] }],

  'b2-1:cover': { p: 'night', els: ['castle', 'rain', 'p1'] },
  'b2-1:0': [{ p: 'indoor', els: ['desk', 'books', 'p1'] }, { p: 'night', els: ['castle', 'rain', 'p1'] }, { p: 'under', els: ['cave', 'p1'] }],
  'b2-1:1': [{ p: 'rain', els: ['rain', 'tree', 'p1'] }, { p: 'warm', els: ['window', 'p1', 'p2'] }, { p: 'night', els: ['snow', 'hills', 'p1'] }],
  'b2-1:2': [{ p: 'night', els: ['snow', 'hills', 'p1', 'p2'] }, { p: 'cool', els: ['waves', 'ship', 'p1'] }, { p: 'dawn', els: ['sunlow', 'hills', 'p1'] }],

  'b2-2:cover': { p: 'night', els: ['city', 'window', 'p1'] },
  'b2-2:0': [{ p: 'indoor', els: ['desk', 'letter', 'p1'] }, { p: 'night', els: ['city', 'rain', 'p1'] }, { p: 'indoor', els: ['window', 'p1', 'p2'] }],
  'b2-2:1': [{ p: 'indoor', els: ['desk', 'jars', 'p1'] }, { p: 'night', els: ['city', 'p1', 'p2'] }, { p: 'warm', els: ['window', 'p1'] }],
  'b2-2:2': [{ p: 'indoor', els: ['window', 'window', 'p1'] }, { p: 'night', els: ['city', 'p1', 'p2'] }, { p: 'dawn', els: ['sunlow', 'city', 'p1'] }],

  'b2-3:cover': { p: 'sea', els: ['waves', 'ship', 'p1'] },
  'b2-3:0': [{ p: 'sea', els: ['waves', 'ship', 'p1'] }, { p: 'under', els: ['cave', 'p1'] }, { p: 'under', els: ['cave', 'p1', 'p2'] }],
  'b2-3:1': [{ p: 'sea', els: ['waves', 'boat', 'p1'] }, { p: 'under', els: ['reef', 'fish', 'p1'] }, { p: 'dusk', els: ['sunlow', 'hills', 'p1'] }],
  'b2-3:2': [{ p: 'warm', els: ['window', 'p1', 'p2'] }, { p: 'indoor', els: ['desk', 'letter', 'p1'] }, { p: 'sea', els: ['waves', 'ship', 'p1'] }],

  'b2-4:cover': { p: 'night', els: ['city', 'stars', 'p1'] },
  'b2-4:0': [{ p: 'night', els: ['city', 'stars', 'p1', 'p2'] }, { p: 'warm', els: ['window', 'p1', 'p2'] }, { p: 'night', els: ['moon', 'city', 'p1'] }],
  'b2-4:1': [{ p: 'warm', els: ['window', 'table', 'p1', 'p2'] }, { p: 'indoor', els: ['shelf', 'books', 'p1'] }, { p: 'night', els: ['stars', 'city', 'p1', 'p2'] }],
  'b2-4:2': [{ p: 'night', els: ['city', 'rain', 'p1'] }, { p: 'cool', els: ['waves', 'p1'] }, { p: 'dawn', els: ['sunlow', 'city', 'p1'] }],

  'c1-1:cover': { p: 'indoor', els: ['desk', 'books', 'p1'] },
  'c1-1:0': [{ p: 'indoor', els: ['desk', 'p1', 'p2'] }, { p: 'warm', els: ['window', 'p1'] }, { p: 'indoor', els: ['table', 'p1', 'window'] }],
  'c1-1:1': [{ p: 'indoor', els: ['shelf', 'books', 'p1'] }, { p: 'night', els: ['city', 'p1', 'p2'] }, { p: 'indoor', els: ['window', 'p1'] }],
  'c1-1:2': [{ p: 'indoor', els: ['table', 'p1', 'window'] }, { p: 'night', els: ['city', 'rain', 'p1'] }, { p: 'dawn', els: ['sunlow', 'city', 'p1'] }],

  'c1-2:cover': { p: 'sea', els: ['waves', 'ship', 'clouds'] },
  'c1-2:0': [{ p: 'night', els: ['city', 'rain', 'p1', 'p2'] }, { p: 'sea', els: ['waves', 'ship', 'p1'] }, { p: 'day', els: ['river', 'tree', 'p1'] }],
  'c1-2:1': [{ p: 'rain', els: ['rain', 'tree', 'p1'] }, { p: 'day', els: ['river', 'palm', 'p1'] }, { p: 'night', els: ['stars', 'river', 'p1'] }],
  'c1-2:2': [{ p: 'indoor', els: ['bed', 'window', 'p1'] }, { p: 'night', els: ['stars', 'river', 'p1', 'p2'] }, { p: 'dusk', els: ['sunlow', 'river', 'p1'] }],

  'c1-3:cover': { p: 'sea', els: ['waves', 'ship', 'clouds'] },
  'c1-3:0': [{ p: 'sea', els: ['waves', 'ship', 'p1'] }, { p: 'indoor', els: ['desk', 'p1', 'p2'] }, { p: 'night', els: ['stars', 'ship', 'p1'] }],
  'c1-3:1': [{ p: 'sea', els: ['waves', 'ship', 'p1', 'p2'] }, { p: 'night', els: ['stars', 'waves', 'p1'] }, { p: 'under', els: ['reef', 'fish', 'p1'] }],
  'c1-3:2': [{ p: 'sea', els: ['waves', 'ship', 'p1'] }, { p: 'rain', els: ['rain', 'waves', 'p1'] }, { p: 'dawn', els: ['sunlow', 'waves', 'p1'] }],

  'c1-4:cover': { p: 'day', els: ['house', 'tree', 'p1'] },
  'c1-4:0': [{ p: 'warm', els: ['window', 'table', 'p1', 'p2'] }, { p: 'day', els: ['house', 'flowers', 'p1', 'p2'] }, { p: 'indoor', els: ['window', 'p1'] }],
  'c1-4:1': [{ p: 'warm', els: ['desk', 'letter', 'p1'] }, { p: 'day', els: ['tree', 'p1', 'p2'] }, { p: 'rain', els: ['rain', 'house', 'p1'] }],
  'c1-4:2': [{ p: 'day', els: ['castle', 'flowers', 'p1', 'p2'] }, { p: 'warm', els: ['window', 'p1', 'p2'] }, { p: 'dusk', els: ['sunlow', 'house', 'p1', 'p2'] }],
};
