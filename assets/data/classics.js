/* Let's English — world classics, rewritten from scratch for graded reading.
   Every text here is original prose written for this app. No text is copied
   from Oxford, Cambridge or any other publisher. The source works are public
   domain; these are new, simplified retellings.
   shape: { id, level, title, titleEn, emoji, minutes, about, dict, chapters[] } */
window.HEKAYA_STORIES = [];

/* ================= A1 ================= */
window.HEKAYA_STORIES.push({
  id: 'a1-1', level: 'A1', title: 'روبنسون كروزو', titleEn: 'Robinson Crusoe', emoji: '🏝️', minutes: 5,
  about: 'روبنسون يسافر في سفينة كبيرة. العاصفة تكسر السفينة، وهو يسبح لوحده لجزيرة. قصة بسيطة عن الشجاعة والصبر.',
  dict: { ship: 'سفينة', storm: 'عاصفة', island: 'جزيرة', alone: 'لوحده', sea: 'بحر', tree: 'شجرة' },
  chapters: [
    {
      title: 'السفينة', titleEn: 'The Ship',
      lines: [
        ['Robinson is on a big ship.', 'روبنسون في سفينة كبيرة.'],
        ['The ship goes to many countries.', 'السفينة بتروح بلاد كتير.'],
        ['Robinson likes the sea.', 'روبنسون بيحب البحر.'],
        ['One day, the sky is black.', 'يوم من الأيام، السما بتبقى سودة.'],
        ['A big storm comes.', 'بتيجي عاصفة كبيرة.'],
        ['The wind is very strong.', 'الهوا قوي جدًا.'],
        ['The ship hits a rock in the night.', 'السفينة بتخبط في صخرة بالليل.'],
        ['Water comes inside the ship.', 'المية بتدخل جوه السفينة.'],
        ['Robinson jumps into the sea.', 'روبنسون بينط في البحر.'],
        ['He swims for a long time.', 'بيعوم وقت طويل.'],
        ['Then he sees land.', 'بعدها بيشوف أرض.']
      ],
      words: { ship: 'سفينة', storm: 'عاصفة', wind: 'رياح', rock: 'صخرة', swims: 'يعوم', land: 'أرض' },
      quiz: [
        { q: 'روبنسون بيروح فين؟', o: ['On a big ship', 'On a train', 'On a bus', 'On a plane'], a: 0, why: 'أول جملة: Robinson is on a big ship.' },
        { q: 'إيه اللي بيحصل بالليل؟', o: ['The ship hits a rock', 'The sun comes up', 'It is very hot', 'The ship stops'], a: 0, why: 'الجملة السابعة: The ship hits a rock in the night.' },
        { q: 'روبنسون بيعمل إيه بعد كده؟', o: ['He jumps into the sea', 'He sleeps', 'He eats bread', 'He calls his mother'], a: 0, why: 'الجملة التاسعة: Robinson jumps into the sea.' }
      ]
    },
    {
      title: 'الجزيرة', titleEn: 'The Island',
      lines: [
        ['Robinson is on a small island.', 'روبنسون في جزيرة صغيرة.'],
        ['He is alone.', 'هو لوحده.'],
        ['There are many trees and birds.', 'فيه شجر كتير وطيور.'],
        ['He looks for water.', 'بيدور على مية.'],
        ['He finds a river near the trees.', 'بيلاقي نهر جنب الشجر.'],
        ['The water is cold and clean.', 'المية باردة ونضيفة.'],
        ['He finds fruit on the trees.', 'بيلاقي فاكهة على الشجر.'],
        ['He makes a small house with wood.', 'بيعمل بيت صغير بالخشب.'],
        ['Every day he looks at the sea.', 'كل يوم بيبص على البحر.'],
        ['He wants a ship, but he sees no ship.', 'عايز سفينة، لكنه مبيشوفش سفينة.']
      ],
      words: { island: 'جزيرة', alone: 'لوحده', birds: 'طيور', river: 'نهر', wood: 'خشب', fruit: 'فاكهة' },
      quiz: [
        { q: 'روبنسون لوحده فين؟', o: ['On a small island', 'In a big city', 'In a school', 'On a train'], a: 0, why: 'الجملة الأولى: Robinson is on a small island.' },
        { q: 'هو بيعمل البيت الصغير من إيه؟', o: ['Wood', 'Paper', 'Ice', 'Glass'], a: 0, why: 'الجملة الثامنة: He makes a small house with wood.' },
        { q: 'هو بيبص على البحر كل يوم ليه؟', o: ['He wants a ship', 'He wants fish', 'He wants rain', 'He wants a cat'], a: 0, why: 'آخر جملتين: He wants a ship, but he sees no ship.' }
      ]
    },
    {
      title: 'صديق', titleEn: 'A Friend',
      lines: [
        ['One morning, Robinson sees a footprint in the sand.', 'صباح يوم، روبنسون بيشوف أثر رجل في الرملة.'],
        ['He is afraid.', 'هو خايف.'],
        ['He looks at the trees and the hills.', 'بيبص على الشجر والتلال.'],
        ['Then he sees five men in a small boat.', 'بعدها بيشوف خمسة رجالة في مركب صغير.'],
        ['One man runs away from the others.', 'واحد بيجري بعيد عن التانيين.'],
        ['Robinson helps him.', 'روبنسون بيساعده.'],
        ['The man is very happy.', 'الراجل مبسوط جدًا.'],
        ['Robinson calls him Friday.', 'روبنسون بيسميه فرايدي.'],
        ['They work together every day.', 'بيشتغلوا مع بعض كل يوم.'],
        ['Friday is a good friend.', 'فرايدي صاحب كويس.'],
        ['One year later, a ship comes to the island.', 'بعد سنة، تيجي سفينة للجزيرة.']
      ],
      words: { footprint: 'أثر رجل', sand: 'رملة', afraid: 'خايف', boat: 'مركب', helps: 'يساعد', together: 'مع بعض' },
      quiz: [
        { q: 'روبنسون بيشوف إيه في الرملة؟', o: ['A footprint', 'A house', 'A ship', 'A book'], a: 0, why: 'أول جملة: he sees a footprint in the sand.' },
        { q: 'روبنسون بيساعد مين؟', o: ['A man from the boat', 'A bird', 'A teacher', 'A soldier'], a: 0, why: 'الجملة السادسة: Robinson helps him — الراجل اللي جري.' },
        { q: 'اسم الصاحب إيه؟', o: ['Friday', 'Monday', 'Omar', 'Robinson'], a: 0, why: 'الجملة الثامنة: Robinson calls him Friday.' }
      ]
    }
  ]
});

window.HEKAYA_STORIES.push({
  id: 'a1-2', level: 'A1', title: 'الأمير والسائل', titleEn: 'The Prince and the Pauper', emoji: '👑', minutes: 5,
  about: 'ولدين بيشبهوا بعض جدًا: واحد أمير وواحد سائل. بيبدلوا هدومهم ليوم واحد، وكل واحد بيشوف حياة التاني.',
  dict: { prince: 'أمير', poor: 'فقير', palace: 'قصر', clothes: 'هدوم', king: 'ملك', same: 'نفس' },
  chapters: [
    {
      title: 'ولدان', titleEn: 'Two Boys',
      lines: [
        ['Tom is a poor boy.', 'توم ولد فقير.'],
        ['He lives near the palace.', 'بيعيش جنب القصر.'],
        ['Every day he looks at the big gate.', 'كل يوم بيبص على البوابة الكبيرة.'],
        ['He wants to see the prince.', 'عايز يشوف الأمير.'],
        ['The prince is Edward.', 'الأمير اسمه إدوارد.'],
        ['Edward is in the palace all day.', 'إدوارد في القصر طول اليوم.'],
        ['He has good food and many books.', 'عنده أكل حلو وكتير من الكتب.'],
        ['But he has no friends.', 'لكن مفيهوش أصحاب.'],
        ['One day Tom stands near the gate.', 'يوم من الأيام توم بيقف جنب البوابة.'],
        ['Edward sees him from the window.', 'إدوارد بيشوفه من الشباك.'],
        ['The two boys look the same.', 'الولادين بيشبهوا بعض.']
      ],
      words: { poor: 'فقير', palace: 'قصر', gate: 'بوابة', prince: 'أمير', books: 'كتب', same: 'نفس' },
      quiz: [
        { q: 'توم بيعيش فين؟', o: ['Near the palace', 'In the palace', 'On an island', 'In a ship'], a: 0, why: 'الجملة الثانية: He lives near the palace.' },
        { q: 'إدوارد عنده إيه كتير؟', o: ['Books and good food', 'Cars', 'Money only', 'Nothing'], a: 0, why: 'الجملة السابعة: He has good food and many books.' },
        { q: 'إدوارد مش عنده إيه؟', o: ['Friends', 'A bed', 'A window', 'A name'], a: 0, why: 'الجملة الثامنة: But he has no friends.' }
      ]
    },
    {
      title: 'يوم جديد', titleEn: 'A New Day',
      lines: [
        ['Edward opens the gate.', 'إدوارد بيفتح البوابة.'],
        ['"Come in," he says to Tom.', '"اتفضل ادخل"، بيقول لتوم.'],
        ['Tom goes inside the palace.', 'توم بيدخل جوه القصر.'],
        ['He sees big rooms and gold chairs.', 'بيشوف أوض كبيرة وكراسي دهب.'],
        ['"Your clothes are old," says Edward.', '"هدومك قديمة"، بيقول إدوارد.'],
        ['"Your clothes are new," says Tom.', '"هدومك جديدة"، بيقول توم.'],
        ['"Let us change clothes," says Edward.', '"تعالى نبدل الهدوم"، بيقول إدوارد.'],
        ['Tom puts on the new clothes.', 'توم بيلبس الهدوم الجديدة.'],
        ['Edward puts on the old clothes.', 'إدوارد بيلبس الهدوم القديمة.'],
        ['Now they look the same.', 'دلوقتي بيشبهوا بعض.'],
        ['Edward goes out of the gate.', 'إدوارد بيخرج من البوابة.']
      ],
      words: { opens: 'يفتح', inside: 'جوه', gold: 'دهب', old: 'قديم', change: 'يبدل', puts: 'يلبس' },
      quiz: [
        { q: 'مين اللي بيفتح البوابة؟', o: ['Edward', 'Tom', 'The king', 'Friday'], a: 0, why: 'أول جملة: Edward opens the gate.' },
        { q: 'إيه اللي بيبدلوه؟', o: ['Clothes', 'Books', 'Food', 'Names'], a: 0, why: 'الجملة السابعة: Let us change clothes.' },
        { q: 'إدوارد بيلبس إيه؟', o: ['The old clothes', 'The new clothes', 'A hat only', 'Nothing'], a: 0, why: 'الجملة التاسعة: Edward puts on the old clothes.' }
      ]
    },
    {
      title: 'في الشارع', titleEn: 'In the Street',
      lines: [
        ['Edward is in the street.', 'إدوارد في الشارع.'],
        ['He is cold and hungry.', 'هو بردان وجعان.'],
        ['People do not know him.', 'الناس مبتعرفوش.'],
        ['A man shouts at him.', 'راجل بيزعق عليه.'],
        ['"Go away, poor boy!"', '"امشي من هنا يا ولد فقير!"'],
        ['Tom is in the palace.', 'توم في القصر.'],
        ['The king is very sick.', 'الملك تعبان جدًا.'],
        ['The king wants to see his son.', 'الملك عايز يشوف ابنه.'],
        ['Tom is afraid, but he goes to the king.', 'توم خايف، لكن بيروح للملك.'],
        ['After three days, Edward comes back to the palace.', 'بعد تلات أيام، إدوارد بيرجع القصر.'],
        ['The two boys are happy again.', 'الولادين مبسوطين تاني.']
      ],
      words: { street: 'شارع', cold: 'بردان', hungry: 'جعان', shouts: 'يزعق', sick: 'تعبان', afraid: 'خايف' },
      quiz: [
        { q: 'إدوارد في الشارع حاسس بإيه؟', o: ['Cold and hungry', 'Happy and full', 'Tired of books', 'Hot and thirsty'], a: 0, why: 'الجملة الثانية: He is cold and hungry.' },
        { q: 'الملك عايز يشوف مين؟', o: ['His son', 'Tom only', 'A doctor', 'The people'], a: 0, why: 'الجملة الثامنة: The king wants to see his son.' },
        { q: 'إدوارد بيرجع القصر بعد كام يوم؟', o: ['Three days', 'One year', 'Ten days', 'Two hours'], a: 0, why: 'الجملة العاشرة: After three days, Edward comes back.' }
      ]
    }
  ]
});

window.HEKAYA_STORIES.push({
  id: 'a1-3', level: 'A1', title: 'جزيرة الكنز', titleEn: 'Treasure Island', emoji: '🗺️', minutes: 5,
  about: 'جيم بيلاقي خريطة في صندوق قديم. الخريطة فيها كنز في جزيرة بعيدة. هو بيمشي في سفينة ويدور على الكنز.',
  dict: { map: 'خريطة', treasure: 'كنز', box: 'صندوق', ship: 'سفينة', gold: 'دهب', island: 'جزيرة' },
  chapters: [
    {
      title: 'الصندوق القديم', titleEn: 'The Old Box',
      lines: [
        ['Jim lives with his mother near the sea.', 'جيم بيعيش مع أمه جنب البحر.'],
        ['They have a small hotel.', 'عندهم فندق صغير.'],
        ['An old sailor lives in the hotel.', 'بحّار عجوز بيعيش في الفندق.'],
        ['He has a big box in his room.', 'عنده صندوق كبير في أوضته.'],
        ['One night, the old sailor is very sick.', 'ليلة، البحّار العجوز بيمرض جدًا.'],
        ['He gives Jim a key.', 'بيدّي جيم مفتاح.'],
        ['"Open the box," he says.', '"افتح الصندوق"، بيقول.'],
        ['Jim opens it in the morning.', 'جيم بيفتحه الصبح.'],
        ['There is a map and some money inside.', 'فيه خريطة وشوية فلوس جوه.'],
        ['The map shows an island with a red X.', 'الخريطة بتورّي جزيرة وعليها X أحمر.']
      ],
      words: { sailor: 'بحّار', box: 'صندوق', key: 'مفتاح', map: 'خريطة', island: 'جزيرة', hotel: 'فندق' },
      quiz: [
        { q: 'مين اللي بيدّي جيم المفتاح؟', o: ['The old sailor', 'His mother', 'A doctor', 'A teacher'], a: 0, why: 'الجملة السادسة: He gives Jim a key — العجوز.' },
        { q: 'جيم بيلاقي إيه في الصندوق؟', o: ['A map and money', 'A cat', 'Old shoes', 'A phone'], a: 0, why: 'الجملة التاسعة: There is a map and some money inside.' },
        { q: 'على الخريطة فيه إيه؟', o: ['An island with a red X', 'A big city', 'A school', 'A river only'], a: 0, why: 'آخر جملة: The map shows an island with a red X.' }
      ]
    },
    {
      title: 'السفينة', titleEn: 'The Ship',
      lines: [
        ['Jim shows the map to his friends.', 'جيم بيوري الخريطة لأصحابه.'],
        ['They buy a big ship.', 'بيشتروا سفينة كبيرة.'],
        ['The ship goes to the island.', 'السفينة بتروح الجزيرة.'],
        ['There are many men on the ship.', 'فيه رجالة كتير في السفينة.'],
        ['One man has only one leg.', 'واحد عنده رجل واحدة بس.'],
        ['His name is Long John.', 'اسمه لونج جون.'],
        ['Long John is kind to Jim.', 'لونج جون طيب مع جيم.'],
        ['But some men want the treasure for themselves.', 'لكن بعض الرجالة عايزين الكنز لنفسهم.'],
        ['Jim hears them at night.', 'جيم بيسمعهم بالليل.'],
        ['He tells his friends.', 'بيقول لأصحابه.'],
        ['Now they are ready.', 'دلوقتي هم مستعدين.']
      ],
      words: { friends: 'أصحاب', buy: 'يشتروا', leg: 'رجل', kind: 'طيب', themselves: 'نفسهم', ready: 'مستعدين' },
      quiz: [
        { q: 'لونج جون عنده إيه مختلف؟', o: ['One leg', 'One eye', 'No hat', 'A red coat'], a: 0, why: 'الجملة الخامسة: One man has only one leg.' },
        { q: 'بعض الرجالة عايزين إيه؟', o: ['The treasure', 'The ship only', 'A new map', 'To go home'], a: 0, why: 'الجملة الثامنة: some men want the treasure for themselves.' },
        { q: 'جيم بيعمل إيه بعد ما يسمعهم؟', o: ['He tells his friends', 'He runs away', 'He sleeps', 'He sells the map'], a: 0, why: 'الجملة العاشرة: He tells his friends.' }
      ]
    },
    {
      title: 'الكنز', titleEn: 'The Treasure',
      lines: [
        ['The ship comes to the island.', 'السفينة بتوصل الجزيرة.'],
        ['Jim and his friends go out in a small boat.', 'جيم وأصحابه بيخرجوا في مركب صغير.'],
        ['They walk for two hours.', 'بيمشوا ساعتين.'],
        ['They see a big tree near a hill.', 'بيشوفوا شجرة كبيرة جنب تل.'],
        ['The X on the map is under the tree.', 'الـ X على الخريطة تحت الشجرة.'],
        ['They dig in the sand.', 'بيحفروا في الرملة.'],
        ['They find an old box.', 'بيلاقوا صندوق قديم.'],
        ['Inside, there is gold and many coins.', 'جوه، فيه دهب وعملات كتير.'],
        ['Long John is not happy.', 'لونج جون مش مبسوط.'],
        ['But Jim gives him some gold.', 'لكن جيم بيديه شوية دهب.'],
        ['Then they go home.', 'بعدها بيرجعوا البيت.']
      ],
      words: { walk: 'يمشي', hill: 'تل', dig: 'يحفر', coins: 'عملات', gold: 'دهب', home: 'البيت' },
      quiz: [
        { q: 'الـ X على الخريطة فين؟', o: ['Under the tree', 'In the sea', 'On the ship', 'Near the hotel'], a: 0, why: 'الجملة الخامسة: The X on the map is under the tree.' },
        { q: 'بيلاقوا إيه في الصندوق؟', o: ['Gold and coins', 'Books', 'Clothes', 'Water'], a: 0, why: 'الجملة الثامنة: there is gold and many coins.' },
        { q: 'جيم بيدّي لونج جون إيه؟', o: ['Some gold', 'The map', 'The ship', 'Nothing'], a: 0, why: 'الجملة العاشرة: Jim gives him some gold.' }
      ]
    }
  ]
});

window.HEKAYA_STORIES.push({
  id: 'a1-4', level: 'A1', title: 'أليس في بلاد العجائب', titleEn: 'Alice in Wonderland', emoji: '🐇', minutes: 5,
  about: 'أليس بتشوف أرنب بيجري وبيمسك ساعة. بتجري وراه وبتقع في حفرة، وتلاقي مكان غريب جدًا تحت الأرض.',
  dict: { rabbit: 'أرنب', hole: 'حفرة', small: 'صغير', door: 'باب', garden: 'جنينة', queen: 'ملكة' },
  chapters: [
    {
      title: 'الأرنب', titleEn: 'The Rabbit',
      lines: [
        ['Alice sits near a big tree.', 'أليس بتقعد جنب شجرة كبيرة.'],
        ['It is a hot day.', 'اليوم حر.'],
        ['She sees a white rabbit.', 'بتشوف أرنب أبيض.'],
        ['The rabbit has a watch.', 'الأرنب عنده ساعة.'],
        ['"I am late! I am late!" he says.', '"أنا متأخر! أنا متأخر!" بيقول.'],
        ['Alice runs after him.', 'أليس بتجري وراه.'],
        ['The rabbit goes into a hole.', 'الأرنب بيدخل حفرة.'],
        ['Alice goes into the hole too.', 'أليس بتدخل الحفرة كمان.'],
        ['She falls down and down.', 'بتقع لتحت ولتحت.'],
        ['Then she is on the floor.', 'بعدها بتبقى على الأرض.']
      ],
      words: { rabbit: 'أرنب', watch: 'ساعة', late: 'متأخر', hole: 'حفرة', falls: 'تقع', floor: 'أرض' },
      quiz: [
        { q: 'الأرنب عنده إيه؟', o: ['A watch', 'A bag', 'A book', 'A hat'], a: 0, why: 'الجملة الرابعة: The rabbit has a watch.' },
        { q: 'أليس بتعمل إيه؟', o: ['She runs after him', 'She sleeps', 'She eats', 'She goes home'], a: 0, why: 'الجملة السادسة: Alice runs after him.' },
        { q: 'أليس بتدخل فين؟', o: ['A hole', 'A house', 'A shop', 'A car'], a: 0, why: 'الجملة الثامنة: Alice goes into the hole too.' }
      ]
    },
    {
      title: 'أبواب صغيرة', titleEn: 'Small Doors',
      lines: [
        ['Alice is in a long room.', 'أليس في أوضة طويلة.'],
        ['There are many doors.', 'فيه أبواب كتير.'],
        ['All the doors are small.', 'كل الأبواب صغيرة.'],
        ['She finds a small key on a table.', 'بتلاقي مفتاح صغير على ترابيزة.'],
        ['She opens a small door.', 'بتفتح باب صغير.'],
        ['Behind the door, there is a garden.', 'ورا الباب، فيه جنينة.'],
        ['But Alice is too big.', 'لكن أليس كبيرة جدًا.'],
        ['She drinks from a small bottle.', 'بتشرب من زجاجة صغيرة.'],
        ['Now she is very small.', 'دلوقتي هي صغيرة جدًا.'],
        ['She goes into the garden.', 'بتدخل الجنينة.']
      ],
      words: { room: 'أوضة', doors: 'أبواب', key: 'مفتاح', garden: 'جنينة', bottle: 'زجاجة', drinks: 'تشرب' },
      quiz: [
        { q: 'أليس بتلاقي إيه على الترابيزة؟', o: ['A small key', 'A cake', 'A hat', 'A pen'], a: 0, why: 'الجملة الرابعة: She finds a small key on a table.' },
        { q: 'ورا الباب فيه إيه؟', o: ['A garden', 'A river', 'A city', 'A ship'], a: 0, why: 'الجملة السادسة: Behind the door, there is a garden.' },
        { q: 'أليس بتشرب ليه؟', o: ['To be small', 'To be hot', 'To sleep', 'To be big'], a: 0, why: 'الجملة الثامنة والتاسعة: She drinks… Now she is very small.' }
      ]
    },
    {
      title: 'الملكة', titleEn: 'The Queen',
      lines: [
        ['In the garden, Alice sees many animals.', 'في الجنينة، أليس بتشوف حيوانات كتير.'],
        ['They are all very busy.', 'كلهم مشغولين جدًا.'],
        ['A cat smiles at her.', 'قطة بتبتسم لها.'],
        ['Then the Queen comes.', 'بعدها بتجي الملكة.'],
        ['The Queen is tall and red.', 'الملكة طويلة وحمرا.'],
        ['"Can you play cards?" she asks.', '"تعرفي تلعبي كوتشينة؟" بتسأل.'],
        ['Alice says yes.', 'أليس بتقول أيوه.'],
        ['They play a strange game.', 'بيلعبوا لعبة غريبة.'],
        ['The Queen is angry, but Alice is not afraid.', 'الملكة متعصبة، لكن أليس مش خايفة.'],
        ['Alice wants to go home.', 'أليس عايزة ترجع البيت.'],
        ['She closes her eyes, and she is under the big tree again.', 'بتقفل عينيها، وبتلاقي نفسها تحت الشجرة الكبيرة تاني.']
      ],
      words: { animals: 'حيوانات', busy: 'مشغولين', smiles: 'تبتسم', queen: 'ملكة', strange: 'غريب', angry: 'متعصبة' },
      quiz: [
        { q: 'مين اللي بيبتسم لأليس؟', o: ['A cat', 'The rabbit', 'The Queen', 'A bird'], a: 0, why: 'الجملة الثالثة: A cat smiles at her.' },
        { q: 'الملكة عايزة تلعب إيه؟', o: ['Cards', 'Football', 'Chess', 'Tennis'], a: 0, why: 'الجملة السادسة: Can you play cards?' },
        { q: 'أليس في الآخر بتعمل إيه؟', o: ['She closes her eyes', 'She runs away', 'She shouts', 'She sleeps in the garden'], a: 0, why: 'آخر جملة: She closes her eyes, and she is under the big tree again.' }
      ]
    }
  ]
});

/* ================= A2 ================= */
window.HEKAYA_STORIES.push({
  id: 'a2-1', level: 'A2', title: 'شيرلوك هولمز: الجوهرة الزرقاء', titleEn: 'Sherlock Holmes: The Blue Carbuncle', emoji: '🔍', minutes: 6,
  about: 'جوهرة زرقاء غالية بتضيع في لندن. شيرلوك هولمز بيلاقيها جوه إوزة! قصة تحقيق بسيطة عن الملاحظة والتفكير.',
  dict: { jewel: 'جوهرة', thief: 'حرامي', hat: 'طاقية', goose: 'إوزة', police: 'بوليس', street: 'شارع' },
  chapters: [
    {
      title: 'الطاقية', titleEn: 'The Hat',
      lines: [
        ['It was the second day after Christmas.', 'كان تاني يوم بعد الكريسماس.'],
        ['Holmes and Watson sat near the fire.', 'هولمز وواتسون قعدوا جنب النار.'],
        ['A man came to the door with an old hat.', 'راجل جه على الباب ومعاه طاقية قديمة.'],
        ['"A man lost this hat in the street," he said.', '"راجل ضيّع الطاقية دي في الشارع"، قال.'],
        ['"He also lost a goose," the man added.', '"وكمان ضيّع إوزة"، الراجل زوّد.'],
        ['Holmes looked at the hat for a long time.', 'هولمز بص على الطاقية وقت طويل.'],
        ['"This man is about forty," he said.', '"الراجل ده عنده حوالي أربعين سنة"، قال.'],
        ['"He has a wife and three children."', '"عنده مرات وتلات عيال."'],
        ['Watson was surprised.', 'واتسون اتفاجئ.'],
        ['"How do you know?" he asked.', '"إزاي عرفت؟" سأل.'],
        ['"The hat tells me," Holmes said, and he smiled.', '"الطاقية بتقوللي"، هولمز قال وابتسم.']
      ],
      words: { hat: 'طاقية', goose: 'إوزة', lost: 'ضايع', surprised: 'متفاجئ', wife: 'مرات', smiled: 'ابتسم' },
      quiz: [
        { q: 'الراجل ضيّع إيه في الشارع؟', o: ['A hat and a goose', 'A bag and a book', 'A coat and a hat', 'A dog'], a: 0, why: 'الجمل الرابعة والخامسة: a man lost this hat… he also lost a goose.' },
        { q: 'هولمز قال إن الراجل عنده كام طفل؟', o: ['Three', 'One', 'Five', 'None'], a: 0, why: 'الجملة الثامنة: He has a wife and three children.' },
        { q: 'واتسون حصل له إيه؟', o: ['He was surprised', 'He was angry', 'He laughed', 'He left'], a: 0, why: 'الجملة التاسعة: Watson was surprised.' }
      ]
    },
    {
      title: 'الإوزة', titleEn: 'The Goose',
      lines: [
        ['Holmes cut the goose open.', 'هولمز فتح الإوزة.'],
        ['Inside, there was a small blue stone.', 'جوه، كان فيه حجر أزرق صغير.'],
        ['It was a diamond, and it was very expensive.', 'كان ألماظة، وكانت غالية جدًا.'],
        ['"This is the Blue Carbuncle," Holmes said.', '"دي الجوهرة الزرقاء"، هولمز قال.'],
        ['"The police looked for it everywhere last week."', '"البوليس دوّر عليها في كل حتة الأسبوع اللي فات."'],
        ['Watson looked at the diamond.', 'واتسون بص على الألماظة.'],
        ['"So the thief put it inside a goose?" he asked.', '"يعني الحرامي حطها جوه إوزة؟" سأل.'],
        ['"Yes," Holmes said. "And then the goose ran away."', '"أيوه"، هولمز قال. "وبعدها الإوزة جريت."'],
        ['They went to the market the next morning.', 'راحوا السوق تاني يوم الصبح.'],
        ['They found the man who sold the goose.', 'لاقوا الراجل اللي باع الإوزة.'],
        ['He told them about a stranger.', 'حكالهم عن راجل غريب.']
      ],
      words: { cut: 'فتح', stone: 'حجر', diamond: 'ألماظة', expensive: 'غالية', thief: 'حرامي', market: 'سوق' },
      quiz: [
        { q: 'جوه الإوزة كان فيه إيه؟', o: ['A blue diamond', 'Money', 'A letter', 'A key'], a: 0, why: 'الجملة الثانية والثالثة: a small blue stone… a diamond.' },
        { q: 'البوليس دوّر على الجوهرة إمتى؟', o: ['Last week', 'Yesterday', 'Last year', 'This morning'], a: 0, why: 'الجملة الخامسة: The police looked for it everywhere last week.' },
        { q: 'راحوا السوق ليه؟', o: ['To find the man who sold the goose', 'To buy food', 'To meet the police', 'To sell the hat'], a: 0, why: 'الجملة التاسعة: They went to the market… They found the man who sold the goose.' }
      ]
    },
    {
      title: 'الحرامي', titleEn: 'The Thief',
      lines: [
        ['The stranger came to Holmes the same evening.', 'الراجل الغريب جه لهولمز نفس المسا.'],
        ['His name was Ryder, and his hands were cold.', 'اسمه رايدر، وإيديه كانت باردة.'],
        ['"I took the stone," he said quietly.', '"أنا خدت الحجر"، قال بهدوء.'],
        ['"I was afraid. I put it in a goose."', '"كنت خايف. حطيته في إوزة."'],
        ['"Then I could not find the goose again."', '"بعدها مقدرتش ألاقي الإوزة تاني."'],
        ['Holmes looked at him for a moment.', 'هولمز بصله لحظة.'],
        ['"The police are looking for you," he said.', '"البوليس بيدور عليك"، قال.'],
        ['Ryder began to cry.', 'رايدر بدأ يعيط.'],
        ['"Go away," Holmes said. "Do not do this again."', '"امشي"، هولمز قال. "متكررش اللي عملته."'],
        ['Watson was angry.', 'واتسون اتعصب.'],
        ['"Why did you let him go?" he asked.', '"ليه سيبته يمشي؟" سأل.'],
        ['"Because he is more afraid now than a prison can make him," Holmes said.', '"لأنه خايف دلوقتي أكتر من أي حبس"، هولمز قال.']
      ],
      words: { quietly: 'بهدوء', afraid: 'خايف', prison: 'حبس', cry: 'يعيط', moment: 'لحظة', stranger: 'غريب' },
      quiz: [
        { q: 'رايدر عمل إيه بالحجر؟', o: ['He put it in a goose', 'He sold it', 'He gave it to the police', 'He threw it in the river'], a: 0, why: 'الجملة الرابعة: I put it in a goose.' },
        { q: 'هولمز عمل إيه مع رايدر؟', o: ['He let him go', 'He called the police', 'He hit him', 'He took his money'], a: 0, why: 'الجملة التاسعة: Go away… Do not do this again.' },
        { q: 'هولمز سابه ليه؟', o: ['He is more afraid than prison can make him', 'He was his friend', 'He had no proof', 'He was tired'], a: 0, why: 'آخر جملة: he is more afraid now than a prison can make him.' }
      ]
    }
  ]
});

window.HEKAYA_STORIES.push({
  id: 'a2-2', level: 'A2', title: 'حول العالم في ٨٠ يوم', titleEn: 'Around the World in 80 Days', emoji: '🌍', minutes: 6,
  about: 'راجل إنجليزي بيعقد رهان إنه يقدر يلف العالم كله في ٨٠ يوم. بيسافر بالقطر والمركب، والوقت بيجري ضده.',
  dict: { bet: 'رهان', train: 'قطر', boat: 'مركب', journey: 'رحلة', late: 'متأخر', arrive: 'يوصل' },
  chapters: [
    {
      title: 'الرهان', titleEn: 'The Bet',
      lines: [
        ['Phileas Fogg was a quiet man from London.', 'فيلياس فوج كان راجل هادي من لندن.'],
        ['He liked everything to be exact.', 'كان بيحب كل حاجة تكون مظبوطة.'],
        ['One evening, his friends spoke about a new train in India.', 'مسا، أصحابه اتكلموا عن قطر جديد في الهند.'],
        ['"Now a man can go around the world in eighty days," one said.', '"دلوقتي الراجل يقدر يلف العالم في تمانين يوم"، واحد قال.'],
        ['"I do not think so," said Fogg.', '"أنا مش شايف كده"، فوج قال.'],
        ['"I can do it," he added. "I will bet twenty thousand pounds."', '"أنا أقدر أعملها"، زوّد. "هراهن بعشرين ألف جنيه."'],
        ['His friends laughed, but they took the bet.', 'أصحابه ضحكوا، لكنهم قبلوا الرهان.'],
        ['Fogg put a small bag in his hand.', 'فوج حط شنطة صغيرة في إيده.'],
        ['He left London that same night.', 'ساب لندن نفس الليلة.'],
        ['His French servant, Passepartout, went with him.', 'خادمه الفرنساوي، باسبورتوت، راح معاه.']
      ],
      words: { quiet: 'هادي', exact: 'مظبوط', bet: 'رهان', laughed: 'ضحكوا', servant: 'خادم', left: 'ساب' },
      quiz: [
        { q: 'فوج راهن بكام؟', o: ['Twenty thousand pounds', 'Eighty pounds', 'Two hundred pounds', 'Nothing'], a: 0, why: 'الجملة السادسة: I will bet twenty thousand pounds.' },
        { q: 'فوج ساب لندن إمتى؟', o: ['That same night', 'The next week', 'In the morning', 'After a year'], a: 0, why: 'الجملة التاسعة: He left London that same night.' },
        { q: 'مين اللي راح معاه؟', o: ['His servant', 'His wife', 'His friend', 'A police officer'], a: 0, why: 'آخر جملة: His French servant, Passepartout, went with him.' }
      ]
    },
    {
      title: 'الهند واليابان', titleEn: 'India and Japan',
      lines: [
        ['The journey was not easy.', 'الرحلة مكانتش سهلة.'],
        ['In India, the train stopped in the middle of a forest.', 'في الهند، القطر وقف في نص غابة.'],
        ['Fogg and Passepartout walked for many hours.', 'فوج وباسبورتوت مشوا ساعات كتير.'],
        ['They found a small village near a river.', 'لاقوا قرية صغيرة جنب نهر.'],
        ['A young woman was in danger there.', 'ست شابة كانت في خطر هناك.'],
        ['Her name was Aouda.', 'اسمها عودة.'],
        ['Fogg helped her, and she came with them.', 'فوج ساعدها، وهي جت معاهم.'],
        ['From India they went to Hong Kong by boat.', 'من الهند راحوا هونج كونج بالمركب.'],
        ['Then to Japan, and then across the Pacific.', 'بعدها لليابان، وبعدها عبر المحيط الهادي.'],
        ['Every day, Fogg wrote the date in his small book.', 'كل يوم، فوج كان بيكتب التاريخ في كتابه الصغير.'],
        ['Every day, the bet was closer.', 'كل يوم، الرهان كان بيقرب.']
      ],
      words: { journey: 'رحلة', forest: 'غابة', village: 'قرية', danger: 'خطر', date: 'تاريخ', closer: 'أقرب' },
      quiz: [
        { q: 'القطر وقف فين في الهند؟', o: ['In the middle of a forest', 'In a big city', 'Near the sea', 'At a station'], a: 0, why: 'الجملة الثانية: the train stopped in the middle of a forest.' },
        { q: 'مين عودة؟', o: ['A young woman they helped', 'A servant', 'Fogg’s wife', 'A police officer'], a: 0, why: 'الجمل الخامسة والسادسة: A young woman was in danger… Her name was Aouda.' },
        { q: 'فوج كان بيكتب إيه كل يوم؟', o: ['The date', 'A letter', 'A story', 'The time'], a: 0, why: 'الجملة العاشرة: Fogg wrote the date in his small book.' }
      ]
    },
    {
      title: 'اليوم الأخير', titleEn: 'The Last Day',
      lines: [
        ['Fogg arrived in London on the eightieth day.', 'فوج وصل لندن في اليوم التمانين.'],
        ['He was very tired, and his clothes were old.', 'كان تعبان جدًا، وهدومه قديمة.'],
        ['He looked at the clock in his house.', 'بص على الساعة في بيته.'],
        ['"I am five minutes late," he said quietly.', '"أنا متأخر خمس دقايق"، قال بهدوء.'],
        ['He sat down and did not speak.', 'قعد ومتكلمش.'],
        ['The next morning, Passepartout ran into the room.', 'تاني يوم الصبح، باسبورتوت جري على الأوضة.'],
        ['"Sir! Today is Saturday, not Sunday!" he shouted.', '"يا سيدي! النهاردة السبت، مش الحد!" زعق.'],
        ['Fogg travelled east, and he forgot one day.', 'فوج سافر شرق، ونسي يوم واحد.'],
        ['He ran to his friends and arrived just in time.', 'جري على أصحابه ووصل في الوقت بالظبط.'],
        ['He won the bet, and he married Aouda.', 'كسب الرهان، واتجوز عودة.'],
        ['"I have a new treasure," he said. "A home."', '"عندي كنز جديد"، قال. "بيت."']
      ],
      words: { tired: 'تعبان', clock: 'ساعة', late: 'متأخر', shouted: 'زعق', forgot: 'نسي', married: 'اتجوز' },
      quiz: [
        { q: 'فوج وصل لندن وهو حاسس بإيه؟', o: ['Very tired', 'Very happy', 'Very angry', 'Very hungry'], a: 0, why: 'الجملة الثانية: He was very tired.' },
        { q: 'ليه فوج افتكر إنه خسر؟', o: ['He forgot one day', 'The train was late', 'He lost his money', 'He was sick'], a: 0, why: 'الجملة الثامنة: Fogg travelled east, and he forgot one day.' },
        { q: 'فوج كسب إيه في الآخر؟', o: ['The bet and Aouda', 'Only money', 'A ship', 'A new job'], a: 0, why: 'الجملة العاشرة: He won the bet, and he married Aouda.' }
      ]
    }
  ]
});

window.HEKAYA_STORIES.push({
  id: 'a2-3', level: 'A2', title: 'رحلة لمركز الأرض', titleEn: 'Journey to the Center of the Earth', emoji: '🌋', minutes: 6,
  about: 'بروفيسور بيلاقي ورقة قديمة فيها كلام غريب. هو وابن أخته بينزلوا من فوهة بركان، ويلاقوا عالم تاني تحت الأرض.',
  dict: { rock: 'صخرة', cave: 'كهف', volcano: 'بركان', paper: 'ورقة', sea: 'بحر', light: 'نور' },
  chapters: [
    {
      title: 'الورقة', titleEn: 'The Paper',
      lines: [
        ['Professor Lidenbrock was a clever man.', 'البروفيسور ليدنبروك كان راجل ذكي.'],
        ['He loved old books and old rocks.', 'كان بيحب الكتب القديمة والصخور القديمة.'],
        ['One afternoon, he found a paper inside a book.', 'مسا، لاقي ورقة جوه كتاب.'],
        ['The words on the paper were strange.', 'الكلام اللي على الورقة كان غريب.'],
        ['His nephew Axel read it many times.', 'ابن أخته أكسل قراها مرات كتير.'],
        ['"It says: go down the volcano," Axel said.', '"مكتوب: انزل من البركان"، أكسل قال.'],
        ['"Then we must go," said the professor.', '"يبقى لازم نروح"، البروفيسور قال.'],
        ['Axel was afraid, but he loved his uncle.', 'أكسل كان خايف، لكنه كان بيحب عمه.'],
        ['They travelled to Iceland in three weeks.', 'سافروا آيسلندا في تلات أسابيع.'],
        ['They found the volcano and began to walk down.', 'لاقوا البركان وبدأوا ينزلوا.']
      ],
      words: { clever: 'ذكي', rocks: 'صخور', strange: 'غريب', nephew: 'ابن الأخت', afraid: 'خايف', began: 'بدأوا' },
      quiz: [
        { q: 'البروفيسور لاقي الورقة فين؟', o: ['Inside a book', 'In a cave', 'On a mountain', 'In the street'], a: 0, why: 'الجملة الثالثة: he found a paper inside a book.' },
        { q: 'الورقة كانت بتقول إيه؟', o: ['Go down the volcano', 'Go home', 'Read this book', 'Find a river'], a: 0, why: 'الجملة السادسة: It says: go down the volcano.' },
        { q: 'سافروا فين؟', o: ['Iceland', 'India', 'Japan', 'London'], a: 0, why: 'الجملة التاسعة: They travelled to Iceland in three weeks.' }
      ]
    },
    {
      title: 'تحت الأرض', titleEn: 'Under the Ground',
      lines: [
        ['They walked for many days with a small light.', 'مشوا أيام كتير بنور صغير.'],
        ['The caves were dark and quiet.', 'الكهوف كانت ضلمة وهادي.'],
        ['Water ran down the walls.', 'المية كانت بتنزل على الحيطة.'],
        ['Then they found a big sea under the ground.', 'بعدها لاقوا بحر كبير تحت الأرض.'],
        ['They built a small boat with wood.', 'عملوا مركب صغير بالخشب.'],
        ['On the sea, they saw huge fish and strange birds.', 'على البحر، شافوا سمك ضخم وطيور غريبة.'],
        ['One day, a storm hit the boat.', 'يوم، عاصفة خبطت المركب.'],
        ['The light went out.', 'النور طفي.'],
        ['Axel was very afraid.', 'أكسل كان خايف جدًا.'],
        ['"Do not move," his uncle said. "We will be fine."', '"متحركش"، عمه قال. "هنبقى كويسين."'],
        ['In the morning, the sea was quiet again.', 'الصبح، البحر بقى هادي تاني.']
      ],
      words: { dark: 'ضلمة', quiet: 'هادي', walls: 'حيطان', built: 'عملوا', huge: 'ضخم', storm: 'عاصفة' },
      quiz: [
        { q: 'عملوا المركب من إيه؟', o: ['Wood', 'Metal', 'Paper', 'Ice'], a: 0, why: 'الجملة الخامسة: They built a small boat with wood.' },
        { q: 'إيه اللي حصل في العاصفة؟', o: ['The light went out', 'The boat flew', 'The sea became small', 'They found gold'], a: 0, why: 'الجملة الثامنة: The light went out.' },
        { q: 'البحر بقى هادي إمتى؟', o: ['In the morning', 'At night', 'After a week', 'Never'], a: 0, why: 'آخر جملة: In the morning, the sea was quiet again.' }
      ]
    },
    {
      title: 'الطريق لفوق', titleEn: 'The Way Up',
      lines: [
        ['They saw a tall wall of rock in front of them.', 'شافوا حيطة صخر عالية قدامهم.'],
        ['There was a small opening at the top.', 'كان فيه فتحة صغيرة فوق.'],
        ['"We must climb," said the professor.', '"لازم نتسلق"، البروفيسور قال.'],
        ['They climbed for two days.', 'تسلقوا يومين.'],
        ['Their hands were tired and their clothes were wet.', 'إيديهم تعبت وهدومهم كانت مبلولة.'],
        ['On the third day, they saw light.', 'في اليوم التالت، شافوا نور.'],
        ['They came out of a volcano in Italy.', 'خرجوا من بركان في إيطاليا.'],
        ['People in a small village helped them.', 'الناس في قرية صغيرة ساعدوهم.'],
        ['"Where are we?" Axel asked.', '"احنا فين؟" أكسل سأل.'],
        ['"We are home," the professor laughed.', '"احنا في بيتنا"، البروفيسور ضحك.'],
        ['They wrote a book about the journey.', 'كتبوا كتاب عن الرحلة.']
      ],
      words: { wall: 'حيطة', opening: 'فتحة', climb: 'يتسلق', wet: 'مبلول', light: 'نور', journey: 'رحلة' },
      quiz: [
        { q: 'قابلهم إيه في الطريق لفوق؟', o: ['A tall wall of rock', 'A big sea', 'A city', 'A forest'], a: 0, why: 'الجملة الأولى: a tall wall of rock in front of them.' },
        { q: 'خرجوا من البركان فين؟', o: ['In Italy', 'In Iceland', 'In Egypt', 'In Japan'], a: 0, why: 'الجملة السابعة: They came out of a volcano in Italy.' },
        { q: 'عملوا إيه بعد الرحلة؟', o: ['They wrote a book', 'They went back down', 'They sold the boat', 'They slept for a year'], a: 0, why: 'آخر جملة: They wrote a book about the journey.' }
      ]
    }
  ]
});

window.HEKAYA_STORIES.push({
  id: 'a2-4', level: 'A2', title: 'الأمير السعيد', titleEn: 'The Happy Prince', emoji: '🕊️', minutes: 5,
  about: 'تمثال دهب في وسط المدينة. طير صغير بيتكلم معاه، والتمثال بيطلب منه يساعد الناس الفقرا اللي في المدينة.',
  dict: { statue: 'تمثال', gold: 'دهب', bird: 'طير', poor: 'فقير', cold: 'بردان', happy: 'مبسوط' },
  chapters: [
    {
      title: 'التمثال', titleEn: 'The Statue',
      lines: [
        ['There was a tall statue in the middle of the city.', 'كان فيه تمثال عالي في نص المدينة.'],
        ['The statue was covered with gold.', 'التمثال كان مغطى بالدهب.'],
        ['It had two big stones for eyes.', 'كان عنده حجرين كبار مكان العينين.'],
        ['People called it the Happy Prince.', 'الناس كانوا بيسمّوه الأمير السعيد.'],
        ['One night, a small bird came to the city.', 'ليلة، طير صغير جه المدينة.'],
        ['The bird was tired and cold.', 'الطير كان تعبان وبردان.'],
        ['It sat under the statue and closed its eyes.', 'قعد تحت التمثال وقفل عينيه.'],
        ['Then the statue spoke.', 'بعدها التمثال اتكلم.'],
        ['"Little bird, can you help me?" he asked.', '"يا طير صغير، تقدر تساعدني؟" سأل.'],
        ['The bird was afraid, but it said yes.', 'الطير كان خايف، لكنه قال أيوه.']
      ],
      words: { statue: 'تمثال', covered: 'مغطى', stones: 'حجارة', tired: 'تعبان', cold: 'بردان', spoke: 'اتكلم' },
      quiz: [
        { q: 'التمثال كان مغطى بإيه؟', o: ['Gold', 'Paint', 'Paper', 'Ice'], a: 0, why: 'الجملة الثانية: The statue was covered with gold.' },
        { q: 'الطير جه المدينة ليه؟', o: ['He was tired and cold', 'To sing', 'To find food', 'To see the king'], a: 0, why: 'الجملتان الخامسة والسادسة: a small bird came… The bird was tired and cold.' },
        { q: 'مين اللي اتكلم الأول؟', o: ['The statue', 'The bird', 'A child', 'A man'], a: 0, why: 'الجملة الثامنة: Then the statue spoke.' }
      ]
    },
    {
      title: 'المدينة الفقيرة', titleEn: 'The Poor City',
      lines: [
        ['"From here, I can see the city," the prince said.', '"من هنا، أنا بشوف المدينة"، الأمير قال.'],
        ['"I see a mother with a sick child."', '"بشوف أم ومعاها ولد عيان."'],
        ['"They have no fire and no bread."', '"مفيش عندهم نار ولا عيش."'],
        ['"Take the gold from my coat and give it to them."', '"خد الدهب من عبايته واديه لهم."'],
        ['The bird took a piece of gold and flew to the house.', 'الطير خد حتة دهب وطار للبيت.'],
        ['The mother smiled for the first time in days.', 'الأم ابتسمت لأول مرة من أيام.'],
        ['The next night, the prince spoke again.', 'الليلة اللي بعدها، الأمير اتكلم تاني.'],
        ['"There is a young man in a cold room."', '"فيه شاب في أوضة باردة."'],
        ['"He writes stories, but he has no food."', '"بيكتب قصص، لكن مفيش عنده أكل."'],
        ['The bird took more gold.', 'الطير خد دهب أكتر.'],
        ['Night after night, the statue lost its gold.', 'ليلة ورا ليلة، التمثال خسر دهبه.']
      ],
      words: { sick: 'عيان', bread: 'عيش', coat: 'عباية', piece: 'حتة', flew: 'طار', lost: 'خسر' },
      quiz: [
        { q: 'الأم كان معاها إيه؟', o: ['A sick child', 'A dog', 'A big box', 'Many friends'], a: 0, why: 'الجملة الثانية: I see a mother with a sick child.' },
        { q: 'الأم ابتسمت إمتى؟', o: ['For the first time in days', 'At night', 'Every day', 'Never'], a: 0, why: 'الجملة السادسة: The mother smiled for the first time in days.' },
        { q: 'التمثال خسر إيه؟', o: ['Its gold', 'Its eyes', 'Its name', 'Its place'], a: 0, why: 'آخر جملة: the statue lost its gold.' }
      ]
    },
    {
      title: 'الشتا', titleEn: 'The Winter',
      lines: [
        ['Winter came to the city.', 'الشتا جه المدينة.'],
        ['The statue had no gold, and it looked grey.', 'التمثال مبقاش عنده دهب، وبقى شكله رمادي.'],
        ['The bird was very weak.', 'الطير كان ضعيف جدًا.'],
        ['"You must go south," the prince said.', '"لازم تروح الجنوب"، الأمير قال.'],
        ['"I will stay with you," the bird answered.', '"أنا هفضل معاك"، الطير رد.'],
        ['One cold morning, the bird did not move.', 'صباح بارد، الطير متحركش.'],
        ['The people of the city came with a cart.', 'ناس المدينة جم بعربية.'],
        ['They took the statue down.', 'نزّلوا التمثال.'],
        ['"This statue is old," they said.', '"التمثال ده قديم"، قالوا.'],
        ['But the children of the city remembered it.', 'لكن عيال المدينة افتكروه.'],
        ['"The Happy Prince helped us," they said.', '"الأمير السعيد ساعدنا"، قالوا.']
      ],
      words: { winter: 'شتا', grey: 'رمادي', weak: 'ضعيف', south: 'الجنوب', cart: 'عربية', remembered: 'افتكروه' },
      quiz: [
        { q: 'التمثال بقى شكله إيه بعد الشتا؟', o: ['Grey and old', 'Gold and new', 'Blue', 'Very big'], a: 0, why: 'الجملة الثانية: it looked grey.' },
        { q: 'الطير قال إيه في الآخر؟', o: ['I will stay with you', 'I will go south', 'I am hungry', 'Goodbye'], a: 0, why: 'الجملة الخامسة: I will stay with you.' },
        { q: 'العيال افتكروا إيه؟', o: ['That the prince helped them', 'The gold', 'The winter', 'The cart'], a: 0, why: 'آخر جملة: The Happy Prince helped us.' }
      ]
    }
  ]
});

/* ================= B1 ================= */
window.HEKAYA_STORIES.push({
  id: 'b1-1', level: 'B1', title: 'ديفيد كوبرفيلد', titleEn: 'David Copperfield', emoji: '📖', minutes: 7,
  about: 'ولد بيكبر في إنجلترا القديمة. بيفقد بيته وأمه، بيشتغل في مصنع وهو صغير، وبعدها بيهرب ويدور على بيته الحقيقي.',
  dict: { factory: 'مصنع', aunt: 'عمة', school: 'مدرسة', money: 'فلوس', escape: 'يهرب', writer: 'كاتب' },
  chapters: [
    {
      title: 'طفولة', titleEn: 'A Childhood',
      lines: [
        ['My name is David Copperfield, and I was born in a small house in England.', 'اسمي ديفيد كوبرفيلد، واتولدت في بيت صغير في إنجلترا.'],
        ['My father died before I was born, so my mother and I lived alone with our servant, Peggotty.', 'أبويا مات قبل ما أتولد، فعشت أنا وأمي لوحدنا مع خدامتنا بيجوتي.'],
        ['Peggotty was kind and warm, and she told me stories every evening.', 'بيجوتي كانت طيبة وحنينة، وكانت بتحكيلي قصص كل مسا.'],
        ['When I was seven, my mother married a man called Mr Murdstone.', 'لما كان عندي سبع سنين، أمي اتجوزت راجل اسمه مستر مردستون.'],
        ['He was cold, and he did not like children.', 'كان قاسي، ومكانش بيحب العيال.'],
        ['He sent me to a school far from home, and he told my mother to be strict with me.', 'بعتنى مدرسة بعيدة عن البيت، وقال لأمي تكون حازمة معايا.'],
        ['My mother was afraid of him, so she said nothing.', 'أمي كانت خايفة منه، فمقولتش حاجة.'],
        ['At school I met a boy called Steerforth, who was older and cleverer than me.', 'في المدرسة قابلت ولد اسمه ستيرفورث، كان أكبر مني وأذكى.'],
        ['I liked him very much, and he was kind to me for a while.', 'عجبني جدًا، وكان طيب معايا فترة.'],
        ['Then my mother died, and everything changed.', 'بعدها أمي ماتت، وكل حاجة اتغيرت.']
      ],
      words: { born: 'اتولد', servant: 'خدامة', strict: 'حازم', cleverer: 'أذكى', died: 'مات', changed: 'اتغير' },
      quiz: [
        { q: 'مين بيجوتي؟', o: ['Their servant', 'His aunt', 'His teacher', 'A neighbour'], a: 0, why: 'الجملة الثانية: our servant, Peggotty.' },
        { q: 'مردستون كان إيه طبعه؟', o: ['Cold and strict', 'Kind and funny', 'Quiet and shy', 'Old and weak'], a: 0, why: 'الجملتان الخامسة والسادسة: He was cold… he told my mother to be strict with me.' },
        { q: 'أمي عملت إيه مع مردستون؟', o: ['She said nothing because she was afraid', 'She shouted at him', 'She left him at once', 'She called the police'], a: 0, why: 'الجملة السابعة: my mother was afraid of him, so she said nothing.' },
        { q: 'ستيرفورث كان إيه؟', o: ['Older and cleverer', 'Younger and quiet', 'A teacher', 'A servant'], a: 0, why: 'الجملة الثامنة: he was older and cleverer than me.' }
      ]
    },
    {
      title: 'المصنع', titleEn: 'The Factory',
      lines: [
        ['Mr Murdstone sent me to work in his factory in London when I was ten.', 'مستر مردستون بعتني أشتغل في مصنعه في لندن لما كان عندي عشر سنين.'],
        ['The work was hard, and the boys were hungry.', 'الشغل كان صعب، والولاد كانوا جعانين.'],
        ['I washed bottles for many hours every day.', 'كنت بغسل إزاز ساعات كتير كل يوم.'],
        ['At night, I slept in a small room with two other boys.', 'بالليل، كنت بنام في أوضة صغيرة مع ولدين تانيين.'],
        ['I did not want to be a factory boy for the rest of my life.', 'مكانش نفسي أكون ولد مصنع لآخر عمري.'],
        ['One morning, I decided to run away.', 'صباح، قررت أهرب.'],
        ['I wrote a letter to Peggotty and asked her for money.', 'كتبت جواب لبيجوتي وطلبت منها فلوس.'],
        ['She sent me everything she had.', 'بعتتلي كل اللي عندها.'],
        ['I walked to Dover with almost nothing in my pockets.', 'مشيت لدوفر وجيوبي فاضية تقريبًا.'],
        ['It was the bravest thing I had ever done.', 'كان أشجع حاجة عملتها في حياتي.']
      ],
      words: { factory: 'مصنع', hungry: 'جعانين', washed: 'غسلت', decided: 'قررت', bravest: 'أشجع', pockets: 'جيوب' },
      quiz: [
        { q: 'ديفيد كان بيشتغل إيه في المصنع؟', o: ['He washed bottles', 'He sold shoes', 'He drove a cart', 'He wrote letters'], a: 0, why: 'الجملة الثالثة: I washed bottles for many hours every day.' },
        { q: 'ديفيد قرر يعمل إيه؟', o: ['Run away', 'Ask for more money', 'Become a teacher', 'Stay for years'], a: 0, why: 'الجملة السادسة: I decided to run away.' },
        { q: 'مين ساعداه بالفلوس؟', o: ['Peggotty', 'Steerforth', 'Mr Murdstone', 'His mother'], a: 0, why: 'الجملتان السابعة والثامنة: I wrote a letter to Peggotty… She sent me everything she had.' },
        { q: 'مشى فين؟', o: ['To Dover', 'To London', 'To Scotland', 'To the factory'], a: 0, why: 'الجملة التاسعة: I walked to Dover.' }
      ]
    },
    {
      title: 'بيت جديد', titleEn: 'A New Home',
      lines: [
        ['My aunt Betsey lived in a small house near the sea in Dover.', 'عمتي بيتسي كانت عايشة في بيت صغير جنب البحر في دوفر.'],
        ['She was a strange woman, but she was fair.', 'كانت ست غريبة، لكنها كانت عادلة.'],
        ['She opened the door, looked at me, and said: "Go away, boy."', 'فتحت الباب، بصلتلي، وقالت: "امشي يا ولد."'],
        ['Then she saw my face and changed her mind.', 'بعدها شافت وشي وغيّرت رأيها.'],
        ['She gave me a bed, new clothes and a new school.', 'إدتني سرير وهدوم جديدة ومدرسة جديدة.'],
        ['I studied hard because I wanted to be a writer.', 'درست بجد عشان كنت عايز أكون كاتب.'],
        ['Years later, I worked in an office and learned to write stories.', 'سنين بعدها، اشتغلت في مكتب واتعلمت أكتب قصص.'],
        ['I married a kind woman and we had a quiet life.', 'اتجوزت ست طيبة وعشنا حياة هادية.'],
        ['I never forgot the factory, or the hungry boys.', 'عمري ما نسيت المصنع، ولا الولاد الجعانين.'],
        ['When I wrote my book, I began with the words: "I was born."', 'لما كتبت كتابي، بدأت بكلمات: "أنا اتولدت."'],
        ['A boy who is not loved can still build a life.', 'الولد اللي مش محبوب لسه يقدر يبني حياة.']
      ],
      words: { fair: 'عادلة', writer: 'كاتب', studied: 'درست', married: 'اتجوزت', forgot: 'نسيت', build: 'يبني' },
      quiz: [
        { q: 'عمته قالتله إيه في الأول؟', o: ['Go away, boy', 'Come in, David', 'Where is your mother?', 'I am sorry'], a: 0, why: 'الجملة الثالثة: Go away, boy.' },
        { q: 'ليه غيّرت رأيها؟', o: ['She saw his face', 'He gave her money', 'He was polite', 'Peggotty asked her'], a: 0, why: 'الجملة الرابعة: Then she saw my face and changed her mind.' },
        { q: 'ديفيد كان عايز يبقى إيه؟', o: ['A writer', 'A factory owner', 'A teacher', 'A sailor'], a: 0, why: 'الجملة السادسة: I wanted to be a writer.' },
        { q: 'كتابه بدأ بكلمات إيه؟', o: ['I was born', 'Go away', 'My mother died', 'The factory'], a: 0, why: 'الجملة العاشرة: I began with the words: "I was born."' }
      ]
    }
  ]
});

window.HEKAYA_STORIES.push({
  id: 'b1-2', level: 'B1', title: 'شيرلوك هولمز: العصابة المرقطة', titleEn: 'Sherlock Holmes: The Speckled Band', emoji: '🐍', minutes: 7,
  about: 'ست شابة بتيجي لهولمز خايفة على حياتها. أختها ماتت فجأة في أوضتها، وهي سامعة صوت صفير بالليل.',
  dict: { whistle: 'صفير', room: 'أوضة', window: 'شباك', rope: 'حبل', doctor: 'دكتور', snake: 'تعبان' },
  chapters: [
    {
      title: 'الزيارة', titleEn: 'The Visit',
      lines: [
        ['One morning, a young woman came to Baker Street and asked to see Mr Sherlock Holmes.', 'صباح، ست شابة جت شارع بيكر وطلبت تشوف مستر شيرلوك هولمز.'],
        ['Her name was Helen Stoner, and her hands were shaking.', 'اسمها هيلين ستونر، وإيديها كانت بترتجف.'],
        ['She told Holmes that her sister had died two years before.', 'حكت لهولمز إن أختها ماتت سنتين قبل كده.'],
        ['"She died in her room, in the middle of the night," Helen said.', '"ماتت في أوضتها، في نص الليل"، هيلين قالت.'],
        ['"Before she died, she said: \'It was the band! The speckled band!\'"', '"قبل ما تموت، قالت: \'كانت العصابة! العصابة المرقطة!\'"'],
        ['Holmes asked about the house, the rooms and the windows.', 'هولمز سأل عن البيت والأوض والشبابيك.'],
        ['"My stepfather is a doctor," she said. "He keeps wild animals."', '"جوز أمي دكتور"، قالت. "بيربي حيوانات برية."'],
        ['"He is a violent man, and he has no friends."', '"هو راجل عنيف، ومفيش عنده أصحاب."'],
        ['"Now I am afraid, because I heard the same whistle last night."', '"دلوقتي أنا خايفة، لأني سمعت نفس الصفير امبارح بالليل."'],
        ['Holmes stood up and looked at the window.', 'هولمز وقف وبص على الشباك.'],
        ['"We will come to your house tonight," he said.', '"هنبجي بيتك الليلة"، قال.']
      ],
      words: { shaking: 'بترتجف', stepfather: 'جوز الأم', wild: 'برية', violent: 'عنيف', whistle: 'صفير', tonight: 'الليلة' },
      quiz: [
        { q: 'هيلين جت لهولمز ليه؟', o: ['She was afraid for her life', 'She lost some money', 'She wanted a job', 'She was ill'], a: 0, why: 'الجملتان الثامنة والتاسعة: he is a violent man… I am afraid.' },
        { q: 'أختها قالت إيه قبل ما تموت؟', o: ['It was the band', 'Call the police', 'I am cold', 'Where is my mother'], a: 0, why: 'الجملة الخامسة: It was the band! The speckled band!' },
        { q: 'جوز أمها بيشتغل إيه؟', o: ['He is a doctor', 'He is a teacher', 'He is a policeman', 'He is a farmer'], a: 0, why: 'الجملة السابعة: My stepfather is a doctor.' },
        { q: 'هيلين سمعت إيه بالليل؟', o: ['The same whistle', 'A loud song', 'A dog', 'A door'], a: 0, why: 'الجملة التاسعة: I heard the same whistle last night.' }
      ]
    },
    {
      title: 'في البيت القديم', titleEn: 'The Old House',
      lines: [
        ['That night, Holmes and Watson waited outside the old house.', 'الليلة دي، هولمز وواتسون استنوا بره البيت القديم.'],
        ['The wind was cold, and the trees moved slowly.', 'الهوا كان بارد، والشجر بيتحرك بهدوء.'],
        ['Helen showed them the room where her sister died.', 'هيلين ورّتهم الأوضة اللي أختها ماتت فيها.'],
        ['Holmes looked at everything with his small lamp.', 'هولمز بص على كل حاجة بلمبته الصغيرة.'],
        ['There was a bell rope near the bed, but it did not work.', 'كان فيه حبل جرس جنب السرير، لكنه مكانش شغال.'],
        ['There was a small hole in the wall, and a lamp under it.', 'كان فيه خرم صغير في الحيطة، ولمبة تحته.'],
        ['"Somebody built this room for a reason," Holmes said quietly.', '"حد بنى الأوضة دي لسبب"، هولمز قال بهدوء.'],
        ['He looked at the doctor’s room next door.', 'بص على أوضة الدكتور اللي جنبها.'],
        ['"The bed is fixed to the floor," he said. "And the rope hangs above the pillow."', '"السرير متثبت في الأرض"، قال. "والحبل معلق فوق المخدة."'],
        ['"We will sleep in this room tonight," Holmes told Helen.', '"هننام في الأوضة دي الليلة"، هولمز قال لهيلين.'],
        ['"Do not make a sound, and do not light a lamp."', '"متعمليش صوت، ومتشعليش لمبة."']
      ],
      words: { lamp: 'لمبة', bell: 'جرس', rope: 'حبل', hole: 'خرم', pillow: 'مخدة', sound: 'صوت' },
      quiz: [
        { q: 'حبل الجرس كان إيه؟', o: ['It did not work', 'New and loud', 'Made of metal', 'Very short'], a: 0, why: 'الجملة الخامسة: it did not work.' },
        { q: 'هولمز لاقي إيه في الحيطة؟', o: ['A small hole', 'A window', 'A picture', 'A door'], a: 0, why: 'الجملة السادسة: There was a small hole in the wall.' },
        { q: 'السرير كان إيه؟', o: ['Fixed to the floor', 'Very big', 'Made of gold', 'Near the window'], a: 0, why: 'الجملة التاسعة: The bed is fixed to the floor.' },
        { q: 'هولمز طلب من هيلين تعمل إيه؟', o: ['Stay silent and no lamp', 'Call the doctor', 'Go to bed early', 'Open the window'], a: 0, why: 'الجملة الأخيرة: Do not make a sound, and do not light a lamp.' }
      ]
    },
    {
      title: 'العصابة المرقطة', titleEn: 'The Speckled Band',
      lines: [
        ['At three in the morning, a small light appeared in the hole in the wall.', 'الساعة تلاتة الصبح، نور صغير ظهر في الخرم اللي في الحيطة.'],
        ['Then a whistle came from the doctor’s room, low and strange.', 'بعدها صفير جه من أوضة الدكتور، واطي وغريب.'],
        ['Something moved above the pillow: a long, thin shape.', 'حاجة اتحركت فوق المخدة: شكل طويل ورخيص.'],
        ['Holmes jumped up and hit it with his stick.', 'هولمز نط وحده بالعصاية.'],
        ['It was a snake, and it was the band that killed Helen’s sister.', 'كان تعبان، وكانت دي العصابة اللي قتلت أخت هيلين.'],
        ['The snake went back into the doctor’s room, and it was angry.', 'التعبان رجع أوضة الدكتور، وكان متعصب.'],
        ['The doctor had trained it to come to the whistle, and to bite the girl on the bed.', 'الدكتور درّبه يجي على الصفير، ويقرص البنت اللي على السرير.'],
        ['Then the snake bit the doctor himself.', 'بعدها التعبان قرص الدكتور نفسه.'],
        ['Holmes did not move, and Watson did not speak.', 'هولمز متحركش، وواتسون متكلمش.'],
        ['In the morning, the police found the doctor dead in his chair.', 'الصبح، البوليس لاقى الدكتور ميت على كرسيه.'],
        ['"Nobody can be safe in a room built for a crime," Holmes said.', '"مفيش حد يبقى آمن في أوضة اتبنت لجريمة"، هولمز قال.']
      ],
      words: { appeared: 'ظهر', shape: 'شكل', stick: 'عصاية', snake: 'تعبان', trained: 'درّب', crime: 'جريمة' },
      quiz: [
        { q: 'النور ظهر فين؟', o: ['In the hole in the wall', 'Under the bed', 'Outside the window', 'On the table'], a: 0, why: 'الجملة الأولى: a small light appeared in the hole in the wall.' },
        { q: 'اللي اتحرك فوق المخدة كان إيه؟', o: ['A snake', 'A rope', 'A cat', 'A bird'], a: 0, why: 'الجملة الثالثة والخامسة: a long, thin shape… It was a snake.' },
        { q: 'الدكتور درّب التعبان على إيه؟', o: ['The whistle', 'The lamp', 'A bell', 'Music'], a: 0, why: 'الجملة السابعة: He had trained it to come to the whistle.' },
        { q: 'الدكتور مات إزاي؟', o: ['The snake bit him', 'Holmes shot him', 'He fell from a window', 'He ran away'], a: 0, why: 'الجملة الثامنة: the snake bit the doctor himself.' }
      ]
    }
  ]
});

window.HEKAYA_STORIES.push({
  id: 'b1-3', level: 'B1', title: 'ترنيمة عيد الميلاد', titleEn: 'A Christmas Carol', emoji: '🕯️', minutes: 7,
  about: 'راجل غني وبخيل بيكره الكريسماس. في ليلة، تلات أرواح بيزوروه ويوروه حياته من الأول للآخر، وبيغيروا كل حاجة.',
  dict: { ghost: 'روح', past: 'الماضي', future: 'المستقبل', money: 'فلوس', poor: 'فقير', kind: 'طيب' },
  chapters: [
    {
      title: 'راجل قاسي', titleEn: 'A Hard Man',
      lines: [
        ['Ebenezer Scrooge was a rich man, but he was not a happy one.', 'إبنيزر سكروج كان راجل غني، لكنه مكانش مبسوط.'],
        ['He worked in an office in London and counted his money every night.', 'كان بيشتغل في مكتب في لندن ويعد فلوسه كل ليلة.'],
        ['He never smiled, and he never gave anything to anybody.', 'عمره ما ابتسم، وعمره ما إدى حاجة لحد.'],
        ['His clerk, Bob Cratchit, worked in a cold room for very little money.', 'كاتبه بوب كراتشيت كان بيشتغل في أوضة باردة بفلوس قليلة جدًا.'],
        ['On Christmas Eve, Scrooge’s nephew came to visit him.', 'ليلة الكريسماس، ابن أخته جه يزوره.'],
        ['"Merry Christmas, uncle!" the young man said.', '"كريسماس سعيد يا عمي!" الشاب قال.'],
        ['"Christmas is a waste of time and money," Scrooge answered.', '"الكريسماس مضيعة وقت وفلوس"، سكروج رد.'],
        ['"You are rich, but you are poor inside," his nephew said quietly, and he left.', '"إنت غني، لكنك فقير من جوه"، ابن أخته قال بهدوء، ومشي.'],
        ['That night, the ghost of his old partner came to his room.', 'الليلة دي، روح شريكه القديم جت أوضته.'],
        ['"Three ghosts will visit you tonight," the ghost said.', '"تلات أرواح هيزوروك الليلة"، الروح قالت.'],
        ['"Listen to them, and change your life."', '"اسمعهم، وغيّر حياتك."']
      ],
      words: { rich: 'غني', counted: 'عد', clerk: 'كاتب', waste: 'مضيعة', partner: 'شريك', ghost: 'روح' },
      quiz: [
        { q: 'سكروج كان بيعمل إيه كل ليلة؟', o: ['He counted his money', 'He visited friends', 'He read books', 'He walked in the city'], a: 0, why: 'الجملة الثانية: he counted his money every night.' },
        { q: 'بوب كراتشيت كان بيشتغل إزاي؟', o: ['In a cold room for little money', 'In a big office for good money', 'Outside in the street', 'At home'], a: 0, why: 'الجملة الرابعة: in a cold room for very little money.' },
        { q: 'ابن أخته قاله إيه؟', o: ['You are poor inside', 'You are right', 'I need money', 'Merry Christmas'], a: 0, why: 'الجملة الثامنة: You are rich, but you are poor inside.' },
        { q: 'مين اللي جه أوضته بالليل؟', o: ['The ghost of his old partner', 'His nephew', 'Bob Cratchit', 'A policeman'], a: 0, why: 'الجملة التاسعة: the ghost of his old partner came to his room.' }
      ]
    },
    {
      title: 'تلات أرواح', titleEn: 'Three Ghosts',
      lines: [
        ['The first ghost took Scrooge back to his childhood.', 'الروح الأولى رجّعت سكروج لطفولته.'],
        ['He saw himself as a lonely boy in an empty school.', 'شاف نفسه ولد لوحده في مدرسة فاضية.'],
        ['He saw his sister, who loved him and died young.', 'شاف أخته، اللي كانت بتحبه وماتت صغيرة.'],
        ['"I was not always like this," Scrooge said, and his eyes were wet.', '"مكانش ده حالي دايمًا"، سكروج قال، وعينيه كانت مبلولة.'],
        ['The second ghost showed him the city on Christmas Day.', 'الروح التانية ورّته المدينة يوم الكريسماس.'],
        ['He saw poor families eating together and laughing.', 'شاف عائلات فقيرة بتاكل مع بعض وبتضحك.'],
        ['He saw Bob Cratchit’s house, where Tiny Tim was ill.', 'شاف بيت بوب كراتشيت، اللي فيه تيمي الصغير عيان.'],
        ['The third ghost did not speak at all.', 'الروح التالتة متكلمتش خالص.'],
        ['It showed him the future: a man had died, and nobody was sad.', 'ورّته المستقبل: راجل مات، ومحدش زعل.'],
        ['Then he saw a small grave with his own name on it.', 'بعدها شاف قبر صغير عليه اسمه.'],
        ['"Tell me that I can change this," Scrooge cried.', '"قوللي إني أقدر أغيّر ده"، سكروج عيّط.']
      ],
      words: { childhood: 'طفولة', lonely: 'لوحده', empty: 'فاضية', families: 'عائلات', grave: 'قبر', future: 'المستقبل' },
      quiz: [
        { q: 'الروح الأولى ورّته إيه؟', o: ['His childhood', 'His office', 'The future', 'The sea'], a: 0, why: 'الجملة الأولى: The first ghost took Scrooge back to his childhood.' },
        { q: 'مين تيمي الصغير؟', o: ['Bob Cratchit’s son', 'Scrooge’s nephew', 'A ghost', 'A doctor'], a: 0, why: 'الجملة السابعة: Bob Cratchit’s house, where Tiny Tim was ill.' },
        { q: 'الروح التالتة ورّته إيه في المستقبل؟', o: ['A man who died and nobody was sad', 'A big party', 'A new office', 'A ship'], a: 0, why: 'الجملة التاسعة: a man had died, and nobody was sad.' },
        { q: 'سكروج طلب إيه؟', o: ['To change the future', 'More money', 'A new ghost', 'To forget everything'], a: 0, why: 'الجملة الأخيرة: Tell me that I can change this.' }
      ]
    },
    {
      title: 'صباح جديد', titleEn: 'A New Morning',
      lines: [
        ['Scrooge opened his eyes, and it was Christmas morning.', 'سكروج فتح عينيه، وكان صبح الكريسماس.'],
        ['He ran to the window and laughed like a young man.', 'جري على الشباك وضحك زي شاب.'],
        ['He sent a big turkey to Bob Cratchit’s house.', 'بعت ديك رومي كبير لبيت بوب كراتشيت.'],
        ['He gave Bob more money and a warm office.', 'إدى بوب فلوس أكتر ومكتب دافي.'],
        ['He visited his nephew and ate dinner with the family.', 'زار ابن أخته وأكل عشا مع العيلة.'],
        ['People in the street were surprised to see him smile.', 'الناس في الشارع اتفاجئوا إنه بيبتسم.'],
        ['He helped Tiny Tim, and the boy did not die.', 'ساعد تيمي الصغير، والولد ماتش.'],
        ['"I will honour Christmas in my heart," Scrooge said.', '"هحترم الكريسماس في قلبي"، سكروج قال.'],
        ['He was not a different man; he was the man he had always been inside.', 'مكانش راجل تاني؛ كان الراجل اللي جواه من زمان.'],
        ['And people said of him: he knew how to keep Christmas well.', 'والناس قالوا عنه: كان يعرف يحتفل بالكريسماس كويس.']
      ],
      words: { turkey: 'ديك رومي', warm: 'دافي', surprised: 'متفاجئين', honour: 'يحترم', heart: 'قلب', celebrate: 'يحتفل' },
      quiz: [
        { q: 'سكروج بعت إيه لبيت بوب؟', o: ['A big turkey', 'A letter', 'Some books', 'A coat'], a: 0, why: 'الجملة الثالثة: He sent a big turkey to Bob Cratchit’s house.' },
        { q: 'الناس اتفاجئوا بإيه؟', o: ['He was smiling', 'He was rich', 'He was old', 'He was late'], a: 0, why: 'الجملة السادسة: People were surprised to see him smile.' },
        { q: 'تيمي الصغير حصل له إيه؟', o: ['He did not die', 'He left the city', 'He became rich', 'He forgot Scrooge'], a: 0, why: 'الجملة السابعة: the boy did not die.' }
      ]
    }
  ]
});

window.HEKAYA_STORIES.push({
  id: 'b1-4', level: 'B1', title: 'آلة الزمن', titleEn: 'The Time Machine', emoji: '⏳', minutes: 7,
  about: 'عالم بيبني آلة بتسافر بالزمن. بيسافر لسنة ٨٠٢٧٠١ ويلاقي عالم غريب: ناس صغيرة بتلعب فوق الأرض، وحاجة تانية تحت الأرض.',
  dict: { machine: 'آلة', future: 'المستقبل', machine: 'آلة', dark: 'ضلمة', fire: 'نار', lost: 'ضايع' },
  chapters: [
    {
      title: 'الآلة', titleEn: 'The Machine',
      lines: [
        ['The Time Traveller was a scientist who loved difficult questions.', 'مسافر الزمن كان عالم بيحب الأسئلة الصعبة.'],
        ['One evening, he showed his friends a small machine of metal and glass.', 'مسا، ورّى أصحابه آلة صغيرة من معدن وزجاج.'],
        ['"This machine can travel through time," he said.', '"الآلة دي تقدر تسافر بالزمن"، قال.'],
        ['His friends laughed, because they did not believe him.', 'أصحابه ضحكوا، لأنهم مصدقوهوش.'],
        ['"Watch," he said, and he pressed a small lever.', '"بصوا"، قال، وضغط ذراع صغير.'],
        ['The machine became a shadow, and then it disappeared.', 'الآلة بقت ظل، وبعدها اختفت.'],
        ['A week later, the Time Traveller came back to dinner with a cut on his face.', 'أسبوع بعدها، مسافر الزمن رجع للعشا وجرح في وشه.'],
        ['"I have been to the year 802,701," he said.', '"كنت في سنة ٨٠٢٧٠١"، قال.'],
        ['His friends stopped laughing and listened.', 'أصحابه بطّلوا يضحكوا وسمعوا.']
      ],
      words: { scientist: 'عالم', metal: 'معدن', glass: 'زجاج', lever: 'ذراع', shadow: 'ظل', disappeared: 'اختفت' },
      quiz: [
        { q: 'الآلة كانت من إيه؟', o: ['Metal and glass', 'Wood and paper', 'Gold and stone', 'Iron and water'], a: 0, why: 'الجملة الثانية: a small machine of metal and glass.' },
        { q: 'أصحابه عملوا إيه؟', o: ['They laughed', 'They ran away', 'They broke it', 'They bought it'], a: 0, why: 'الجملة الرابعة: His friends laughed.' },
        { q: 'سافر لسنة كام؟', o: ['802,701', '2027', '1802', '3000'], a: 0, why: 'الجملة الثامنة: I have been to the year 802,701.' }
      ]
    },
    {
      title: 'الناس الصغيرة', titleEn: 'The Little People',
      lines: [
        ['In the future, the world was green and quiet.', 'في المستقبل، العالم كان أخضر وهادي.'],
        ['There were no cities, no cars and no smoke.', 'مكانش فيه مدن، ولا عربيات، ولا دخان.'],
        ['The Time Traveller met small, beautiful people called the Eloi.', 'مسافر الزمن قابل ناس صغيرة وجميلة اسمهم الإيلوي.'],
        ['They played all day, ate fruit and laughed at everything.', 'كانوا بيلعبوا طول اليوم، ياكلوا فاكهة، ويضحكوا على كل حاجة.'],
        ['They had no books and no work.', 'مكانش عندهم كتب ولا شغل.'],
        ['At first, he thought they were happy.', 'في الأول، افتكر إنهم مبسوطين.'],
        ['Then he noticed that they were afraid of the dark.', 'بعدها لاحظ إنهم خايفين من الضلمة.'],
        ['They never went out at night, and they never asked why.', 'عمرهم ما خرجوا بالليل، وعمرهم ما سألوا ليه.'],
        ['His time machine had disappeared from the field where he left it.', 'آلة الزمن بتاعته اختفت من الأرض اللي سابها فيها.'],
        ['He was a stranger in a world with no past and no memory.', 'كان غريب في عالم مفيش فيه ماضي ولا ذاكرة.']
      ],
      words: { smoke: 'دخان', fruit: 'فاكهة', noticed: 'لاحظ', dark: 'ضلمة', stranger: 'غريب', memory: 'ذاكرة' },
      quiz: [
        { q: 'الإيلوي كانوا بيعملوا إيه طول اليوم؟', o: ['They played and ate fruit', 'They worked in factories', 'They read books', 'They built cities'], a: 0, why: 'الجملة الرابعة: They played all day, ate fruit.' },
        { q: 'كانوا خايفين من إيه؟', o: ['The dark', 'The water', 'The Eloi', 'The sun'], a: 0, why: 'الجملة السابعة: they were afraid of the dark.' },
        { q: 'آلة الزمن حصل لها إيه؟', o: ['It disappeared', 'It broke in two', 'He sold it', 'It turned into gold'], a: 0, why: 'الجملة التاسعة: His time machine had disappeared.' }
      ]
    },
    {
      title: 'تحت الأرض', titleEn: 'Under the Ground',
      lines: [
        ['One night, the Time Traveller followed a strange sound to a deep hole.', 'ليلة، مسافر الزمن تبع صوت غريب لحد حفرة عميقة.'],
        ['Under the ground lived another people: the Morlocks.', 'تحت الأرض كان عايش شعب تاني: المورلوك.'],
        ['They were pale, and their eyes were big and red.', 'كانوا شاحبين، وعينيهم كبيرة وحمرا.'],
        ['They worked machines in the dark, and they ate meat.', 'كانوا بيشغلوا آلات في الضلمة، وبياكلوا لحمة.'],
        ['He understood the terrible truth: the Eloi were their food.', 'فهم الحقيقة المرعبة: الإيلوي كانوا أكلهم.'],
        ['He escaped with a fire, and the Morlocks were afraid of it.', 'هرب بنار، والمورلوك كانوا خايفين منها.'],
        ['He found his machine behind a metal door.', 'لاقي آلته ورا باب معدني.'],
        ['He travelled forward again, to the end of the world.', 'سافر لقدام تاني، لآخر العالم.'],
        ['The sun was huge and red, and the earth was empty.', 'الشمس كانت ضخمة وحمرا، والأرض فاضية.'],
        ['He came back to his friends and told them everything.', 'رجع لأصحابه وحكالهم كل حاجة.'],
        ['"We are not the end of the story," he said. "We are only a page."', '"إحنا مش آخر القصة"، قال. "إحنا صفحة بس."']
      ],
      words: { pale: 'شاحب', meat: 'لحمة', truth: 'حقيقة', escaped: 'هرب', huge: 'ضخمة', empty: 'فاضية' },
      quiz: [
        { q: 'المورلوك كانوا عايشين فين؟', o: ['Under the ground', 'In the trees', 'On the sea', 'In the sky'], a: 0, why: 'الجملة الثانية: Under the ground lived another people.' },
        { q: 'الحقيقة المرعبة كانت إيه؟', o: ['The Eloi were their food', 'The world had no sun', 'The machine was broken', 'The Eloi were machines'], a: 0, why: 'الجملة الخامسة: the Eloi were their food.' },
        { q: 'هرب إزاي؟', o: ['With a fire', 'With a boat', 'With a friend', 'By running fast'], a: 0, why: 'الجملة السادسة: He escaped with a fire.' }
      ]
    }
  ]
});

/* ================= B2 ================= */
window.HEKAYA_STORIES.push({
  id: 'b2-1', level: 'B2', title: 'فرانكنشتاين', titleEn: 'Frankenstein', emoji: '⚡', minutes: 8,
  about: 'طالب علم بيحاول يعمل كائن حي من أجزاء. الكائن بيصحى، وبعدها بيبدأ سؤال أخطر: مين المسؤول عن اللي عملناه؟',
  dict: { creature: 'كائن', lab: 'معمل', lightning: 'برق', guilt: 'ذنب', alone: 'لوحده', promise: 'وعد' },
  chapters: [
    {
      title: 'الطالب', titleEn: 'The Student',
      lines: [
        ['Victor Frankenstein grew up in Geneva, in a family that loved him.', 'فيكتور فرانكنشتاين كبر في جنيف، في عيلة كانت بتحبه.'],
        ['As a boy, he read old books about science and the secrets of life.', 'وهو صغير، قرأ كتب قديمة عن العلم وأسرار الحياة.'],
        ['At university, he studied chemistry with a passion that frightened his teachers.', 'في الجامعة، درس الكيمياء بشغف خوّف أساتذته.'],
        ['"If I can find the cause of life," he wrote, "I can give life to dead matter."', '"لو لقيت سبب الحياة"، كتب، "أقدر أدّي الحياة لمادة ميتة."'],
        ['He worked for two years in a small laboratory, away from everyone.', 'اشتغل سنتين في معمل صغير، بعيد عن الكل.'],
        ['He collected parts from dead bodies and built a creature taller than a man.', 'جمع أجزاء من أجساد ميتة وعمل كائن أطول من الراجل.'],
        ['On a cold November night, he brought it to life.', 'ليلة نوفمبر باردة، خلاه يعيش.'],
        ['The creature opened one yellow eye and looked at him.', 'الكائن فتح عين صفرا وبصله.'],
        ['Victor ran out of the room and did not look back.', 'فيكتور جري من الأوضة ومبصش وراه.']
      ],
      words: { chemistry: 'كيمياء', passion: 'شغف', laboratory: 'معمل', bodies: 'أجساد', creature: 'كائن', matter: 'مادة' },
      quiz: [
        { q: 'فيكتور كان بيدرس إيه في الجامعة؟', o: ['Chemistry', 'History', 'Law', 'Medicine only'], a: 0, why: 'الجملة الثالثة: he studied chemistry with a passion.' },
        { q: 'الكائن اتعمل من إيه؟', o: ['Parts from dead bodies', 'Wood and metal', 'Paper and glass', 'Water and earth'], a: 0, why: 'الجملة السادسة: He collected parts from dead bodies.' },
        { q: 'فيكتور عمل إيه أول ما الكائن صحى؟', o: ['He ran away', 'He spoke to it', 'He called a doctor', 'He smiled'], a: 0, why: 'الجملة الأخيرة: Victor ran out of the room.' }
      ]
    },
    {
      title: 'الكائن', titleEn: 'The Creature',
      lines: [
        ['The creature learned to walk, to speak, and to read.', 'الكائن اتعلم يمشي، يتكلم، ويقرأ.'],
        ['He hid in a forest and watched a poor family through a hole in the wall.', 'اختبى في غابة وراقب عيلة فقيرة من خرم في الحيطة.'],
        ['He helped them at night by leaving wood at their door.', 'ساعدهم بالليل بسيب خشب على بابهم.'],
        ['When he finally showed himself, they screamed and ran away.', 'لما ظهر في الآخر، زعقوا وجروا.'],
        ['"Everywhere I go, people are afraid of my face," he said later.', '"في أي حتة أروحها، الناس خايفة من وشي"، قال بعدها.'],
        ['"I did not choose to be born. Why am I hated?"', '"أنا مختارتش أتولد. ليه الناس بتكرهني؟"'],
        ['He found Victor’s notebook and learned his maker’s name.', 'لاقى كراسة فيكتور وعرف اسم اللي عمله.'],
        ['He asked for one thing: a companion, as ugly as himself.', 'طلب حاجة واحدة: صاحب، زييه في القبح.'],
        ['"Make me a wife, and I will leave you alone for ever," he said.', '"اعملي مرات، وأنا هسيبك في حالك للأبد"، قال.'],
        ['Victor began the work, then destroyed it in horror.', 'فيكتور بدأ الشغل، وبعدها دمّره في رعب.'],
        ['"Then I will be with you on your wedding night," the creature promised.', '"يبقى هكون معاك ليلة فرحك"، الكائن وعد.']
      ],
      words: { hid: 'اختبى', screamed: 'زعقوا', hated: 'مكروه', maker: 'الصانع', companion: 'صاحب', destroyed: 'دمّر' },
      quiz: [
        { q: 'الكائن كان بيساعد العيلة إزاي؟', o: ['He left wood at their door', 'He gave them money', 'He cooked for them', 'He fixed their house'], a: 0, why: 'الجملة الثالثة: leaving wood at their door.' },
        { q: 'العيلة عملت إيه لما شافته؟', o: ['They screamed and ran', 'They thanked him', 'They invited him in', 'They gave him food'], a: 0, why: 'الجملة الرابعة: they screamed and ran away.' },
        { q: 'الكائن طلب إيه من فيكتور؟', o: ['A companion', 'Money', 'A house', 'His notebook'], a: 0, why: 'الجملة الثامنة: a companion, as ugly as himself.' },
        { q: 'فيكتور عمل إيه في الشغل التاني؟', o: ['He destroyed it', 'He finished it', 'He sold it', 'He hid it'], a: 0, why: 'الجملة العاشرة: Victor began the work, then destroyed it in horror.' }
      ]
    },
    {
      title: 'النهاية', titleEn: 'The End',
      lines: [
        ['On his wedding night, Victor waited with a pistol in his hand.', 'ليلة فرحه، فيكتور استنى بمسدس في إيده.'],
        ['The creature came, but not for him.', 'الكائن جه، لكن مش عشانه.'],
        ['Elizabeth, his wife, was killed in her room.', 'إليزابيث، مراته، اتقتلت في أوضتها.'],
        ['Victor followed the creature across Europe and into the frozen north.', 'فيكتور تبع الكائن عبر أوروبا ودخل الشمال المتجمد.'],
        ['On a ship in the ice, he told his story to a young explorer.', 'على مركب في التلج، حكى قصته لمستكشف شاب.'],
        ['"I was a good man once," he said. "I wanted knowledge, and I found guilt."', '"كنت راجل كويس زمان"، قال. "عايز علم، ولقيت ذنب."'],
        ['He died on the ship, tired and alone.', 'مات على المركب، تعبان ولوحده.'],
        ['The creature came to the body and cried over it.', 'الكائن جه للجسد وعيّط عليه.'],
        ['"He hated me, and I hated him, but he was the only one who knew me," he said.', '"هو كرهني وأنا كرهته، لكنه الوحيد اللي عرفني"، قال.'],
        ['Then the creature walked out into the ice and was never seen again.', 'بعدها الكائن مشي في التلج وعمره ما اتشاف تاني.'],
        ['The explorer turned the ship home, and told the story to his sister.', 'المستكشف رجّع المركب، وحكى القصة لأخته.']
      ],
      words: { pistol: 'مسدس', killed: 'اتقتلت', frozen: 'متجمد', explorer: 'مستكشف', knowledge: 'علم', guilt: 'ذنب' },
      quiz: [
        { q: 'مين اللي اتقتل ليلة الفرح؟', o: ['Elizabeth', 'Victor', 'The explorer', 'The creature'], a: 0, why: 'الجملة الثالثة: Elizabeth, his wife, was killed.' },
        { q: 'فيكتور مات فين؟', o: ['On a ship in the ice', 'In Geneva', 'In a laboratory', 'In a forest'], a: 0, why: 'الجملة السابعة: He died on the ship.' },
        { q: 'الكائن عمل إيه بعد موت فيكتور؟', o: ['He cried over the body and left into the ice', 'He went to Geneva', 'He killed the explorer', 'He built a new lab'], a: 0, why: 'الجملتان الثامنة والعاشرة: cried over it… walked out into the ice.' }
      ]
    }
  ]
});

window.HEKAYA_STORIES.push({
  id: 'b2-2', level: 'B2', title: 'دكتور جيكل ومستر هايد', titleEn: 'Dr Jekyll and Mr Hyde', emoji: '🧪', minutes: 8,
  about: 'دكتور محترم بيعمل دواء بيخليه يبقى إنسان تاني: شرير وقوي. في الأول بيختار، وبعدها مبقاش قادر يختار.',
  dict: { medicine: 'دوا', lawyer: 'محامي', evil: 'شر', face: 'وش', will: 'إرادة', secret: 'سر' },
  chapters: [
    {
      title: 'الباب', titleEn: 'The Door',
      lines: [
        ['Mr Utterson was a lawyer, and he did not like gossip.', 'مستر أوترسون كان محامي، ومكانش بيحب الكلام على الناس.'],
        ['But he was worried about his old friend, Dr Henry Jekyll.', 'لكنه كان قلقان على صاحبه القديم، دكتور هنري جيكل.'],
        ['Jekyll had made a strange will: everything he owned would go to a man called Edward Hyde.', 'جيكل عمل وصية غريبة: كل اللي يملكه يروح لراجل اسمه إدوارد هايد.'],
        ['Nobody knew Hyde, and nobody liked his face.', 'محدش كان يعرف هايد، ومحدش حب وشه.'],
        ['One night, Utterson saw Hyde walk into an old door in a side street.', 'ليلة، أوترسون شاف هايد بيدخل باب قديم في شارع جانبي.'],
        ['The same door, he discovered, was the back entrance to Jekyll’s laboratory.', 'نفس الباب، اكتشف، كان باب خلفي لمعمل جيكل.'],
        ['"Jekyll, you are in danger," Utterson said the next day.', '"جيكل، إنت في خطر"، أوترسون قال تاني يوم.'],
        ['"It is not what you think," Jekyll answered. "I can get rid of Hyde whenever I choose."', '"مش زي ما إنت فاكر"، جيكل رد. "أنا أقدر أتخلص من هايد وقت ما أختار."'],
        ['"Then why do you keep him?" Utterson asked.', '"يبقى ليه سايبه؟" أوترسون سأل.'],
        ['Jekyll did not answer, and his hands were shaking.', 'جيكل مردش، وإيديه كانت بترتجف.']
      ],
      words: { lawyer: 'محامي', gossip: 'كلام على الناس', will: 'وصية', laboratory: 'معمل', danger: 'خطر', shaking: 'بترتجف' },
      quiz: [
        { q: 'أوترسون كان بيشتغل إيه؟', o: ['A lawyer', 'A doctor', 'A policeman', 'A teacher'], a: 0, why: 'الجملة الأولى: Mr Utterson was a lawyer.' },
        { q: 'وصية جيكل كانت بتقول إيه؟', o: ['Everything goes to Hyde', 'Everything goes to Utterson', 'His house goes to the city', 'Nothing was written'], a: 0, why: 'الجملة الثالثة: everything he owned would go to a man called Edward Hyde.' },
        { q: 'الباب القديم كان إيه؟', o: ['The back door of the laboratory', 'A shop', 'A church', 'Hyde’s house'], a: 0, why: 'الجملة السادسة: the back entrance to Jekyll’s laboratory.' },
        { q: 'جيكل قال إنه يقدر يعمل إيه؟', o: ['Get rid of Hyde whenever he chooses', 'Stop the gossip', 'Leave London', 'Change his will'], a: 0, why: 'الجملة الثامنة: I can get rid of Hyde whenever I choose.' }
      ]
    },
    {
      title: 'التحول', titleEn: 'The Change',
      lines: [
        ['Years before, Jekyll had believed that every man has two natures: a good one and an evil one.', 'سنين قبل كده، جيكل كان مقتنع إن كل راجل عنده طبيعتين: واحدة طيبة وواحدة شريرة.'],
        ['He wanted to separate them, so the good part could be free of guilt.', 'كان عايز يفصلهم، عشان الجزء الطيب يبقى حر من الذنب.'],
        ['He made a drink in his laboratory and swallowed it.', 'عمل شراب في معملة وشربه.'],
        ['His body changed: he became smaller, younger, and full of energy.', 'جسمه اتغير: بقى أصغر، شب، ومليان طاقة.'],
        ['He felt free, and he did not care about anything.', 'حس إنه حر، ومبقاش يهمه أي حاجة.'],
        ['As Hyde, he walked the streets of London at night and did terrible things.', 'كهايد، كان بيمشي شوارع لندن بالليل وبعمل حاجات بشعة.'],
        ['As Jekyll, he gave money to the poor and worked for his friends.', 'كجيكل، كان بيدّي فلوس للفقرا ويشتغل لأصحابه.'],
        ['At first he could change back whenever he wanted.', 'في الأول كان يقدر يرجع وقت ما يحب.'],
        ['Then one morning, he woke up as Hyde without drinking anything.', 'بعدها صباح، صحى هايد من غير ما يشرب حاجة.'],
        ['He had to run to the laboratory to become himself again.', 'لازم يجري للمعمل عشان يرجع نفسه تاني.'],
        ['"The drug is not my tool any more," he wrote. "It is my master."', '"الدوا مبقاش أداتي"، كتب. "بقى سيدي."']
      ],
      words: { natures: 'طبائع', separate: 'يفصل', swallowed: 'شرب', energy: 'طاقة', terrible: 'بشعة', master: 'سيد' },
      quiz: [
        { q: 'جيكل كان مقتنع بإيه؟', o: ['Every man has two natures', 'Science can cure everything', 'Money changes people', 'Dreams are dangerous'], a: 0, why: 'الجملة الأولى: every man has two natures.' },
        { q: 'هو بقى إيه بعد الشراب؟', o: ['Smaller, younger and full of energy', 'Taller and older', 'Blind and weak', 'Very quiet'], a: 0, why: 'الجملة الرابعة: he became smaller, younger, and full of energy.' },
        { q: 'إيه اللي حصل صباح؟', o: ['He woke up as Hyde without drinking', 'He lost his laboratory', 'He forgot his name', 'He became a doctor'], a: 0, why: 'الجملة التاسعة: he woke up as Hyde without drinking anything.' },
        { q: 'جيكل كتب إيه عن الدوا؟', o: ['It is my master', 'It is safe', 'It is finished', 'It is a gift'], a: 0, why: 'الجملة الأخيرة: It is my master.' }
      ]
    },
    {
      title: 'آخر ليلة', titleEn: 'The Last Night',
      lines: [
        ['In the last weeks, Jekyll stopped leaving the house.', 'في الأسابيع الأخيرة، جيكل بطّل يخرج من البيت.'],
        ['His servants heard strange sounds in the laboratory.', 'خدامينه سمعوا أصوات غريبة في المعمل.'],
        ['Utterson came to the door and called his name.', 'أوترسون جه على الباب ونادى على اسمه.'],
        ['A voice answered, but it was not Jekyll’s voice.', 'صوت رد، لكنه مكانش صوت جيكل.'],
        ['"I cannot see you," the voice said. "Go away."', '"مش أقدر أشوفك"، الصوت قال. "امشي."'],
        ['The servants broke down the door.', 'الخدامين كسروا الباب.'],
        ['On the floor lay a small, twisted body in a doctor’s coat.', 'على الأرض كان فيه جسم صغير ملتوي في بالطو دكتور.'],
        ['In his hand was a bottle with a strange smell.', 'في إيده كان فيه إزازة بريحة غريبة.'],
        ['Beside it was a letter for Utterson.', 'جنبها كان فيه جواب لأوترسون.'],
        ['"I became what I wanted to be," Jekyll had written, "and then I could not stop."', '"بقيت اللي أنا عايزه"، جيكل كان كاتب، "وبعدها مقدرتش أوقف."'],
        ['"The worst prison is the one we build ourselves."', '"أوحش حبس هو اللي بنبنيه بإيدينا."']
      ],
      words: { servants: 'خدامين', voice: 'صوت', twisted: 'ملتوي', bottle: 'إزازة', prison: 'حبس', stopped: 'أوقف' },
      quiz: [
        { q: 'الخدامين سمعوا إيه؟', o: ['Strange sounds in the laboratory', 'A party', 'A dog', 'Music'], a: 0, why: 'الجملة الثانية: strange sounds in the laboratory.' },
        { q: 'الصوت قال إيه؟', o: ['I cannot see you', 'Come in', 'Help me', 'I am fine'], a: 0, why: 'الجملة الخامسة: I cannot see you. Go away.' },
        { q: 'اللي كان على الأرض كان إيه؟', o: ['A small twisted body', 'A broken machine', 'A lot of books', 'A sleeping man'], a: 0, why: 'الجملة السابعة: a small, twisted body in a doctor’s coat.' },
        { q: 'الجواب قال إيه في الآخر؟', o: ['The worst prison is the one we build ourselves', 'I am sorry for the mess', 'Please tell my friends', 'Science is useless'], a: 0, why: 'الجملة الأخيرة: The worst prison is the one we build ourselves.' }
      ]
    }
  ]
});

window.HEKAYA_STORIES.push({
  id: 'b2-3', level: 'B2', title: 'الكونت دي مونت كريستو', titleEn: 'The Count of Monte Cristo', emoji: '⚓', minutes: 8,
  about: 'بحّار شاب بيتظلم ويدخل السجن سنين. بيهرب، بيلاقي كنز، وبيرجع للمدينة باسم جديد عشان يسأل سؤال واحد: العدل.',
  dict: { prison: 'سجن', treasure: 'كنز', revenge: 'انتقام', friend: 'صاحب', escape: 'هروب', justice: 'عدل' },
  chapters: [
    {
      title: 'السجن', titleEn: 'The Prison',
      lines: [
        ['Edmond Dantès was nineteen and about to become captain of his own ship.', 'إدموند دانتيس كان عنده تسعتاشر سنة وكان قريب يبقى قبطان سفينته.'],
        ['He was going to marry Mercédès, the woman he loved.', 'كان هيتجوز ميرسيديس، الست اللي بيحبها.'],
        ['Three men were jealous of him: Danglars, Fernand and the prosecutor Villefort.', 'تلات رجالة كانوا غيرانين منه: دانجلار، فيرنان، والمدعي فيلفور.'],
        ['They wrote a false letter and called him a traitor.', 'كتبوا جواب مزور وقالوا عليه خاين.'],
        ['He was arrested on his wedding day and taken to the Château d’If, a prison in the sea.', 'اتقبض عليه يوم فرحه واتاخد لحصن إيف، سجن في البحر.'],
        ['He spent fourteen years there, and at first he wanted only to die.', 'قعد فيه أربعتاشر سنة، وفي الأول كان عايز يموت بس.'],
        ['Then he met the Abbé Faria, a prisoner in the next cell who dug a tunnel between them.', 'بعدها قابل الأب فاريا، سجين في الزنزانة اللي جنبه حفر نفق بينهم.'],
        ['Faria taught him languages, science and history, and told him about a treasure on the island of Monte Cristo.', 'فاريا علّمه لغات وعلوم وتاريخ، وحكاله عن كنز في جزيرة مونت كريستو.'],
        ['When Faria died, Edmond escaped in the dead man’s bag and swam to freedom.', 'لما فاريا مات، إدموند هرب في كيس الميت وعام للحرية.'],
        ['"I was a good man," he said in the water. "Now I will be justice."', '"كنت راجل كويس"، قال في المية. "دلوقتي هكون العدل."']
      ],
      words: { captain: 'قبطان', jealous: 'غيرانين', traitor: 'خاين', arrested: 'اتقبض عليه', tunnel: 'نفق', freedom: 'حرية' },
      quiz: [
        { q: 'مين اللي اتهموه ظلم؟', o: ['Three jealous men', 'His captain', 'His father', 'Mercédès'], a: 0, why: 'الجملة الثالثة: Three men were jealous of him.' },
        { q: 'قعد في السجن كام سنة؟', o: ['Fourteen', 'Four', 'Forty', 'Nineteen'], a: 0, why: 'الجملة السادسة: He spent fourteen years there.' },
        { q: 'فاريا علّمه إيه؟', o: ['Languages, science and history', 'Only how to dig', 'How to sail', 'Nothing'], a: 0, why: 'الجملة الثامنة: Faria taught him languages, science and history.' },
        { q: 'هرب إزاي؟', o: ['In the dead man’s bag', 'Through the front door', 'On a boat', 'With a guard’s help'], a: 0, why: 'الجملة التاسعة: Edmond escaped in the dead man’s bag.' }
      ]
    },
    {
      title: 'الكنز', titleEn: 'The Treasure',
      lines: [
        ['Edmond found the island and the treasure: gold, jewels and coins in a hidden cave.', 'إدموند لاقي الجزيرة والكنز: دهب وجواهر وعملات في كهف مخبي.'],
        ['He was rich beyond any dream, and nobody knew his face.', 'بقى غني أكتر من أي حلم، ومحدش كان يعرف وشه.'],
        ['He learned everything about his enemies before he moved.', 'اتعلم كل حاجة عن أعدائه قبل ما يتحرك.'],
        ['Danglars had become a rich banker.', 'دانجلار بقى بنكي غني.'],
        ['Fernand had married Mercédès and become a count.', 'فيرنان اتجوز ميرسيديس وبقى كونت.'],
        ['Villefort had become the most powerful judge in Paris.', 'فيلفور بقى أقوى قاضي في باريس.'],
        ['Edmond returned to Paris as the Count of Monte Cristo: a stranger with a cold smile.', 'إدموند رجع باريس باسم الكونت دي مونت كريستو: غريب بابتسامة باردة.'],
        ['He did not use a sword. He used their own secrets.', 'مكانش بيستخدم سيف. كان بيستخدم أسرارهم.'],
        ['"I do not want to kill them," he said. "I want them to see themselves."', '"مش عايز أقتلهم"، قال. "عايزهم يشوفوا نفسهم."']
      ],
      words: { jewels: 'جواهر', hidden: 'مخبي', banker: 'بنكي', judge: 'قاضي', sword: 'سيف', secrets: 'أسرار' },
      quiz: [
        { q: 'الكنز كان فين؟', o: ['In a hidden cave', 'In a bank', 'On a ship', 'In Paris'], a: 0, why: 'الجملة الأولى: gold, jewels and coins in a hidden cave.' },
        { q: 'فيرنان بقى إيه؟', o: ['A count', 'A judge', 'A banker', 'A sailor'], a: 0, why: 'الجملة الخامسة: Fernand had married Mercédès and become a count.' },
        { q: 'إدموند استخدم إيه ضدهم؟', o: ['Their own secrets', 'A sword', 'The police', 'Money only'], a: 0, why: 'الجملة الثامنة: He used their own secrets.' }
      ]
    },
    {
      title: 'السؤال الأخير', titleEn: 'The Last Question',
      lines: [
        ['One by one, his enemies lost everything: money, name, family, freedom.', 'واحد ورا التاني، أعدائه خسروا كل حاجة: فلوس، اسم، عيلة، حرية.'],
        ['Fernand killed himself when his past was made public.', 'فيرنان قتل نفسه لما ماضيه بان للناس.'],
        ['Danglars lost his fortune and ran away.', 'دانجلار خسر ثروته وهرب.'],
        ['Villefort saw his crimes in court, spoken by his own daughter.', 'فيلفور شاف جرائمه في المحكمة، وبنته نفسها قالتها.'],
        ['But revenge did not make Edmond happy.', 'لكن الانتقام مفرّحش إدموند.'],
        ['He saw a boy die because of his plan, and he stopped.', 'شاف ولد مات بسبب خطته، فوقف.'],
        ['"I have played God, and I was not good at it," he said.', '"لعبت دور رب، ومكانش لعبي كويس"، قال.'],
        ['Mercédès came to him one last time and asked him to spare her son.', 'ميرسيديس جت له آخر مرة وطلبت منه يسيب ابنها.'],
        ['He let them go, and gave them money for a quiet life.', 'سيّبهم يمشوا، وإداهم فلوس لحياة هادية.'],
        ['He wrote a letter to a young friend: "Wait and hope."', 'كتب جواب لصاحب شاب: "استنى وأمل."'],
        ['"All human wisdom is in two words: wait and hope."', '"كل حكمة البشر في كلمتين: استنى وأمل."']
      ],
      words: { fortune: 'ثروة', crimes: 'جرائم', court: 'محكمة', revenge: 'انتقام', spare: 'يسيب', wisdom: 'حكمة' },
      quiz: [
        { q: 'فيرنان عمل إيه لما ماضيه بان؟', o: ['He killed himself', 'He ran to Paris', 'He became a judge', 'He asked for help'], a: 0, why: 'الجملة الثانية: Fernand killed himself.' },
        { q: 'ليه إدموند وقف؟', o: ['A boy died because of his plan', 'He ran out of money', 'He was arrested', 'He forgot his enemies'], a: 0, why: 'الجملة السادسة: He saw a boy die because of his plan, and he stopped.' },
        { q: 'الكلمتين اللي في آخر الجواب إيه؟', o: ['Wait and hope', 'Live and forget', 'Fight and win', 'Love and fear'], a: 0, why: 'الجملتان الأخيرتان: Wait and hope.' }
      ]
    }
  ]
});

window.HEKAYA_STORIES.push({
  id: 'b2-4', level: 'B2', title: 'جاتسبي العظيم', titleEn: 'The Great Gatsby', emoji: '🥂', minutes: 7,
  about: 'راجل غني جدًا بيعمل حفلات كل أسبوع في بيت كبير، ومحدش يعرف هو مين. السبب: ست واحدة من زمان.',
  dict: { party: 'حفلة', neighbour: 'جار', dream: 'حلم', money: 'فلوس', past: 'الماضي', light: 'نور' },
  chapters: [
    {
      title: 'الجار', titleEn: 'The Neighbour',
      lines: [
        ['In the summer of 1922, I rented a small house on Long Island.', 'في صيف ١٩٢٢، أجّرت بيت صغير في لونج آيلاند.'],
        ['My neighbour lived in a huge house and gave a party every Saturday night.', 'جاري كان عايش في بيت ضخم وبيعمل حفلة كل سبت بالليل.'],
        ['His name was Jay Gatsby, and nobody knew where his money came from.', 'اسمه جاي جاتسبي، ومحدش كان يعرف فلوسه منين.'],
        ['Music came across the water, and hundreds of people came and went.', 'المزيكا كانت بتيجي عبر المية، ومئات الناس كانوا بيجوا ويمشوا.'],
        ['I met him at one of his own parties, and he was not drinking.', 'قابلته في حفلة من حفلاته، ومكانش بيشرب.'],
        ['"I am not a good host," he said. "I only wanted to see one person."', '"أنا مش مضيف شاطر"، قال. "أنا عايز أشوف شخص واحد بس."'],
        ['That person was Daisy Buchanan, my cousin, who lived across the bay.', 'الشخص ده كان ديزي بوكانان، بنت خالتي، اللي عايشة على الشط التاني.'],
        ['Gatsby had loved her five years before, when he was a poor soldier.', 'جاتسبي كان بيحبها خمس سنين قبل كده، لما كان عسكري فقير.'],
        ['She married a rich man, and he spent five years building a life she would notice.', 'اتجوزت راجل غني، وهو صرف خمس سنين يبني حياة تلاحظها.']
      ],
      words: { rented: 'أجّرت', neighbour: 'جار', huge: 'ضخم', soldier: 'عسكري', cousin: 'بنت الخالة', notice: 'تلاحظ' },
      quiz: [
        { q: 'جاتسبي كان بيعمل حفلات إمتى؟', o: ['Every Saturday night', 'Every day', 'Once a year', 'On Sundays'], a: 0, why: 'الجملة الثانية: a party every Saturday night.' },
        { q: 'جاتسبي كان عايز يشوف مين؟', o: ['Daisy Buchanan', 'His brother', 'The police', 'His boss'], a: 0, why: 'الجملتان السادسة والسابعة: I only wanted to see one person… Daisy Buchanan.' },
        { q: 'جاتسبي كان إيه قبل خمس سنين؟', o: ['A poor soldier', 'A rich banker', 'A teacher', 'A farmer'], a: 0, why: 'الجملة الثامنة: when he was a poor soldier.' }
      ]
    },
    {
      title: 'الحلم', titleEn: 'The Dream',
      lines: [
        ['Gatsby asked me to invite Daisy to my house for tea.', 'جاتسبي طلب مني أعزم ديزي على شاي في بيتي.'],
        ['He sent flowers, a man to cut my grass, and a new suit for himself.', 'بعت ورد، وراجل يقص النجيلة، وبدلة جديدة لنفسه.'],
        ['When she arrived, he was so nervous that he knocked a clock off the table.', 'لما وصلت، كان متوتر لدرجة إنه وقع ساعة من على الترابيزة.'],
        ['For an hour they did not speak about anything important.', 'لمدة ساعة متكلموش في أي حاجة مهمة.'],
        ['Then he showed her his house: shirts in every colour, a pool, a piano.', 'بعدها ورّاها بيته: قمصان بكل لون، حمام سباحة، بيانو.'],
        ['"I have been here alone for years," he said. "The house is only a place to wait."', '"أنا هنا لوحدي من سنين"، قال. "البيت مجرد مكان أستنى فيه."'],
        ['Daisy cried into his shirts and said she had never seen such beautiful things.', 'ديزي عيّطت في قمصانه وقالت إنها عمرها ما شافت حاجات جميلة كده.'],
        ['"Can we go back?" he asked. "To the way we were?"', '"نقدر نرجع؟" سأل. "زي ما كنا؟"'],
        ['"You cannot repeat the past," I told him.', '"مينفعش تعيد الماضي"، قلت له.'],
        ['"Of course you can," he said, and he believed it.', '"أكيد ينفع"، قال، وكان مصدق.']
      ],
      words: { invite: 'يعزم', nervous: 'متوتر', shirts: 'قمصان', pool: 'حمام سباحة', repeat: 'يعيد', believed: 'مصدق' },
      quiz: [
        { q: 'جاتسبي كان متوتر لدرجة إنه عمل إيه؟', o: ['He knocked a clock off the table', 'He left the room', 'He shouted', 'He broke a window'], a: 0, why: 'الجملة الثالثة: he knocked a clock off the table.' },
        { q: 'جاتسبي طلب من ديزي إيه؟', o: ['To go back to the past', 'To lend him money', 'To sell the house', 'To meet his family'], a: 0, why: 'الجملة الثامنة: Can we go back? To the way we were?' },
        { q: 'الراوي قاله إيه؟', o: ['You cannot repeat the past', 'You should buy a new house', 'She loves you', 'You must leave'], a: 0, why: 'الجملة التاسعة: You cannot repeat the past.' }
      ]
    },
    {
      title: 'النور الأخير', titleEn: 'The Last Light',
      lines: [
        ['The summer ended badly.', 'الصيف خلص بشكل وحش.'],
        ['Driving back from New York, Daisy hit and killed a woman with Gatsby’s car.', 'وهي راجعة من نيويورك، ديزي خبطت وقتلت ست بعربية جاتسبي.'],
        ['The woman was the wife of the garage owner, a man called Wilson.', 'الست كانت مرات صاحب الجراج، راجل اسمه ويلسون.'],
        ['Gatsby decided to take the blame, because he still believed he could save Daisy.', 'جاتسبي قرر يتحمل الغلط، لأنه لسه مصدق إنه يقدر ينقذ ديزي.'],
        ['Wilson came to Gatsby’s house with a gun.', 'ويلسون جه بيت جاتسبي بمسدس.'],
        ['He shot Gatsby in the pool and then shot himself.', 'ضرب جاتسبي في حمام السباحة وبعدها ضرب نفسه.'],
        ['Nobody came to the funeral except his father and me.', 'محدش جه الجنازة غير أبوه وأنا.'],
        ['Daisy and her husband had gone away without leaving an address.', 'ديزي وجوزها سافروا من غير ما يسيبوا عنوان.'],
        ['I sat on the beach and looked at the green light at the end of Daisy’s dock.', 'قعدت على الشط وبصيت على النور الأخضر في آخر مرسى ديزي.'],
        ['Gatsby believed in that light, and it was only a light.', 'جاتسبي كان مصدق في النور ده، وكان مجرد نور.'],
        ['So we beat on, boats against the current, and we never arrive.', 'فبنكمل، مراكب ضد التيار، وعمرنا ما بنوصل.']
      ],
      words: { blame: 'الغلط', gun: 'مسدس', funeral: 'جنازة', address: 'عنوان', dock: 'مرسى', current: 'تيار' },
      quiz: [
        { q: 'مين اللي كان سايق العربية وقت الحادثة؟', o: ['Daisy', 'Gatsby', 'Wilson', 'The narrator'], a: 0, why: 'الجملة الثانية: Daisy hit and killed a woman with Gatsby’s car.' },
        { q: 'جاتسبي قرر يعمل إيه؟', o: ['Take the blame', 'Call the police', 'Leave the country', 'Sell the car'], a: 0, why: 'الجملة الرابعة: Gatsby decided to take the blame.' },
        { q: 'مين اللي جه الجنازة؟', o: ['His father and the narrator', 'Daisy', 'Hundreds of guests', 'Wilson'], a: 0, why: 'الجملة السابعة: Nobody came to the funeral except his father and me.' }
      ]
    }
  ]
});

/* ================= C1 ================= */
window.HEKAYA_STORIES.push({
  id: 'c1-1', level: 'C1', title: 'صورة دوريان جراي', titleEn: 'The Picture of Dorian Gray', emoji: '🖼️', minutes: 9,
  about: 'لوحة بتشيل سنين صاحبها. الشاب بيفضل جميل، والصورة بتكبر وتبان فيها كل حاجة عملها. ثمن الجمال من غير أخلاق.',
  dict: { portrait: 'لوحة', sin: 'ذنب', beauty: 'جمال', conscience: 'ضمير', secret: 'سر', youth: 'شباب' },
  chapters: [
    {
      title: 'اللوحة', titleEn: 'The Portrait',
      lines: [
        ['Basil Hallward was a painter who believed that art should be silent about the artist’s own life.', 'بازل هالوارد كان رسام مؤمن إن الفن لازم يسكت عن حياة الرسام نفسه.'],
        ['Yet in Dorian Gray’s portrait he had put more of himself than he would ever admit.', 'ومع ذلك، في لوحة دوريان جراي حط من نفسه أكتر مما كان هيعترف.'],
        ['Lord Henry Wotton, standing in the studio with a cigarette, said the obvious thing beautifully.', 'اللورد هنري ووتون، واقف في الأتيليه بسيجارة، قال الحقيقة الواضحة بشكل جميل.'],
        ['"Youth is the only thing worth having," he said. "And it goes first."', '"الشباب هو الحاجة الوحيدة اللي تستاهل"، قال. "وهو أول حاجة تروح."'],
        ['Dorian listened, and something in him turned over like a key in a lock.', 'دوريان سمع، وحاجة جواه اتحركت زي مفتاح في قفل.'],
        ['"I would give my soul for that," he said, looking at the painting.', '"أدّي روحي مقابل ده"، قال وهو بيبص على اللوحة.'],
        ['"You would give your soul for a face?" Lord Henry asked, amused.', '"تدّي روحك مقابل وش؟" اللورد هنري سأل، وهو مستمتع.'],
        ['"For my face as it is now," Dorian answered. "For ever."', '"مقابل وشي زي ما هو دلوقتي"، دوريان رد. "للأبد."'],
        ['The wish was not spoken to anyone in particular, which is why nobody thought to refuse it.', 'الأمنية مكانتش موجهة لحد معين، وعشان كده محدش فكر يرفضها.']
      ],
      words: { painter: 'رسام', admit: 'يعترف', youth: 'شباب', soul: 'روح', amused: 'مستمتع', refuse: 'يرفض' },
      quiz: [
        { q: 'اللورد هنري قال إيه عن الشباب؟', o: ['It is the only thing worth having, and it goes first', 'It is a waste of time', 'It comes with money', 'It can be bought'], a: 0, why: 'الجملة الرابعة: Youth is the only thing worth having… And it goes first.' },
        { q: 'دوريان طلب إيه؟', o: ['To keep his face as it is for ever', 'To become a painter', 'To sell the painting', 'To leave London'], a: 0, why: 'الجملة الثامنة: For my face as it is now. For ever.' },
        { q: 'ليه محدش رفض الأمنية؟', o: ['It was not spoken to anyone in particular', 'Nobody heard it', 'It was written down', 'It was a joke'], a: 0, why: 'الجملة الأخيرة: not spoken to anyone in particular.' }
      ]
    },
    {
      title: 'السنين', titleEn: 'The Years',
      lines: [
        ['The wish came true in the most literal and therefore cruellest way.', 'الأمنية اتحققت بأكثر طريقة حرفية، وبالتالي أقسى.'],
        ['Dorian’s face did not change, but the portrait did.', 'وش دوريان متغيرش، لكن اللوحة اتغيرت.'],
        ['After a cruel word to a young actress, he found a sneer on the painted mouth.', 'بعد كلمة قاسية لممثلة شابة، لاقي ابتسامة ساخرة على الشفايف المرسومة.'],
        ['He locked the picture in an old schoolroom and kept the key in his pocket.', 'قفل الصورة في أوضة دراسة قديمة وحط المفتاح في جيبه.'],
        ['Society forgave him everything, because society forgives a beautiful face.', 'المجتمع سامحه على كل حاجة، لأن المجتمع بيسامح الوش الجميل.'],
        ['He collected music, jewels and stories, and he grew bored of each in turn.', 'جمع مزيكا وجواهر وحكايات، وزهق من كل واحدة بالدور.'],
        ['Basil came one night to ask what had happened to him.', 'بازل جه ليلة يسأله إيه اللي حصل له.'],
        ['Dorian showed him the portrait, and Basil recognised his own work and did not recognise the man in it.', 'دوريان ورّاه اللوحة، وبازل عرف شغله ومقدرش يعرف الراجل اللي فيها.'],
        ['"This is the face of a man who has done evil," Basil said.', '"ده وش راجل عمل شر"، بازل قال.'],
        ['Dorian could not bear to be seen, so he made sure he was not.', 'دوريان مقدرش يتحمل إن حد يشوفه، فخلى باله إنه ميتشافش.']
      ],
      words: { literal: 'حرفي', portrait: 'لوحة', sneer: 'ابتسامة ساخرة', forgave: 'سامح', bored: 'زهقان', evil: 'شر' },
      quiz: [
        { q: 'إيه اللي اتغير مع السنين؟', o: ['The portrait', 'Dorian’s face', 'The house', 'Lord Henry'], a: 0, why: 'الجملة الثانية: Dorian’s face did not change, but the portrait did.' },
        { q: 'المجتمع سامحه ليه؟', o: ['Because he had a beautiful face', 'Because he was rich', 'Because he was innocent', 'Because nobody knew him'], a: 0, why: 'الجملة الخامسة: society forgives a beautiful face.' },
        { q: 'بازل قال إيه عن اللوحة؟', o: ['This is the face of a man who has done evil', 'It is my best work', 'It is not finished', 'It is a copy'], a: 0, why: 'الجملة التاسعة: This is the face of a man who has done evil.' }
      ]
    },
    {
      title: 'السكين', titleEn: 'The Knife',
      lines: [
        ['Dorian decided that the picture was his conscience, and that a conscience is an inconvenient thing to keep in a locked room.', 'دوريان قرر إن اللوحة هي ضميره، وإن الضمير حاجة مش مريحة تتحفظ في أوضة مقفولة.'],
        ['He took a knife and went up to the schoolroom.', 'خد سكينة وطلع لأوضة الدراسة.'],
        ['The face in the painting was old, cruel and tired, and it smiled at him.', 'الوش في اللوحة كان عجوز وقاسي وتعبان، وكان بيبتسملُه.'],
        ['He drove the knife into the canvas.', 'غز السكينة في اللوحة.'],
        ['The servants heard a scream, and then nothing.', 'الخدامين سمعوا صرخة، وبعدها ولا حاجة.'],
        ['They broke in and found an old, ugly dead man on the floor, with a knife in his heart.', 'كسروا الباب ولاقوا راجل عجوز بشع ميت على الأرض، وسكينة في قلبه.'],
        ['On the wall hung the portrait of a young man in all his beauty.', 'على الحيطة كانت معلقة صورة شاب في كل جماله.'],
        ['Nobody could say who the dead man was, and nobody asked too carefully.', 'محدش عرف يقول مين الراجل الميت، ومحدش سأل بتركيز زيادة.'],
        ['Lord Henry, hearing the news, said only: "It is a pity. He was a charming fellow."', 'اللورد هنري، لما سمع الخبر، قال بس: "خسارة. كان شاب لطيف."'],
        ['The picture had kept its promise, which is the trouble with promises made to nobody.', 'اللوحة وفّت بوعدها، ودي مشكلة الوعود اللي بتتعمل لحد.']
      ],
      words: { conscience: 'ضمير', inconvenient: 'مش مريح', cruel: 'قاسي', canvas: 'لوحة القماش', scream: 'صرخة', charming: 'لطيف' },
      quiz: [
        { q: 'دوريان قرر يعمل إيه؟', o: ['Destroy the picture', 'Show the picture', 'Sell the picture', 'Paint a new one'], a: 0, why: 'الجملتان الأولى والرابعة: He drove the knife into the canvas.' },
        { q: 'الخدامين لاقوا إيه؟', o: ['An old dead man and a young portrait', 'A broken window', 'An empty room', 'Dorian asleep'], a: 0, why: 'الجملتان السادسة والسابعة: an old, ugly dead man… the portrait of a young man.' },
        { q: 'اللورد هنري قال إيه؟', o: ['It is a pity; he was charming', 'I told you so', 'Call the police', 'I am sorry for Basil'], a: 0, why: 'الجملة التاسعة: It is a pity. He was a charming fellow.' }
      ]
    }
  ]
});

window.HEKAYA_STORIES.push({
  id: 'c1-2', level: 'C1', title: 'قلب الظلام', titleEn: 'Heart of Darkness', emoji: '🌫️', minutes: 9,
  about: 'بحّار بيحكي رحلة نهر في أفريقيا الاستعمارية. بيدور على راجل اسمه كورتز، وبيلاقي نفسه بيسأل أسئلة عن الحضارة.',
  dict: { river: 'نهر', jungle: 'غابة', ivory: 'عاج', silence: 'سكوت', darkness: 'ظلام', truth: 'حقيقة' },
  chapters: [
    {
      title: 'النهر', titleEn: 'The River',
      lines: [
        ['Marlow sat on the deck of a ship in the Thames and said that England, too, had once been a dark place.', 'مارلو قعد على سطح مركب في نهر التايمز وقال إن إنجلترا كمان كانت زمان مكان مظلم.'],
        ['The others laughed politely; they had heard him tell stories before.', 'التانيين ضحكوا بأدب؛ سمعوه يحكي قصص قبل كده.'],
        ['He had once been employed by a trading company to carry ivory down a river in Africa.', 'مرة كان موظف في شركة تجارة عشان ينزّل عاج في نهر في أفريقيا.'],
        ['The company spoke about civilisation; the stations he passed spoke about something else.', 'الشركة كانت بتتكلم عن الحضارة؛ المحطات اللي عدّى عليها كانت بتتكلم عن حاجة تانية.'],
        ['Men were working in chains, and men were dying in the shade, and the ledgers were neat.', 'رجالة كانوا بيشتغلوا بالسلاسل، ورجالة بيموتوا في الظل، والدفاتر كانت نضيفة.'],
        ['He learned that one agent, Mr Kurtz, sent down more ivory than all the others together.', 'عرف إن وكيل واحد، مستر كورتز، بينزّل عاج أكتر من كل التانيين مع بعض.'],
        ['"He is a remarkable man," the manager said, with a smile that had no warmth in it.', '"هو راجل استثنائي"، المدير قال، بابتسامة مفيها دفا.'],
        ['Marlow was sent up the river to find him.', 'مارلو اتبعت فوق النهر عشان يلاقيه.'],
        ['"The river was there," he said, "like a snake, waiting."', '"النهر كان هناك"، قال، "زي تعبان، مستني."']
      ],
      words: { deck: 'سطح المركب', ivory: 'عاج', chains: 'سلاسل', ledgers: 'دفاتر', remarkable: 'استثنائي', employed: 'موظف' },
      quiz: [
        { q: 'مارلو كان بيشتغل لمين؟', o: ['A trading company', 'The navy', 'A newspaper', 'A school'], a: 0, why: 'الجملة الثالثة: employed by a trading company.' },
        { q: 'كورتز كان مشهور بإيه؟', o: ['He sent down more ivory than the others', 'He was a doctor', 'He built schools', 'He spoke many languages'], a: 0, why: 'الجملة السادسة: sent down more ivory than all the others together.' },
        { q: 'مارلو اتبعت يعمل إيه؟', o: ['Find Kurtz up the river', 'Buy ivory', 'Build a station', 'Return home'], a: 0, why: 'الجملة الثامنة: Marlow was sent up the river to find him.' }
      ]
    },
    {
      title: 'الرحلة', titleEn: 'The Journey',
      lines: [
        ['The journey took weeks, and the fog was so thick that the boat moved by sound.', 'الرحلة خدت أسابيع، والضباب كان تخين لدرجة إن المركب بتمشي بالصوت.'],
        ['In the jungle, drums spoke all night and nobody translated them.', 'في الغابة، الطبول كانت بتتكلم طول الليل ومحدش كان بيترجمها.'],
        ['The men on the boat began to look at the trees as if the trees were watching.', 'الرجالة على المركب بدأوا يبصوا على الشجر كأن الشجر بيراقبهم.'],
        ['"We are accustomed to look upon the shackled form of a conquered monster," Marlow said, "but here there was something worse: a free one."', '"إحنا متعودين نبص على شكل مقيّد لوحش مقهور"، مارلو قال، "لكن هنا كان فيه حاجة أسوأ: وحش حر."'],
        ['They were attacked from the bank, and the man steering the boat was killed.', 'اتهجموا عليهم من الشط، والراجل اللي كان بيسوق المركب اتقتل.'],
        ['Marlow blew the whistle, and the sound scattered the men in the trees.', 'مارلو صفّر، والصوت فرّق الرجالة اللي في الشجر.'],
        ['Then there was silence again, and the silence was the worst part.', 'بعدها رجع السكوت تاني، والسكوت كان أسوأ حاجة.'],
        ['"I have never seen anything so hopeless," he said.', '"عمري ما شفت حاجة بلا أمل كده"، قال.'],
        ['They arrived at Kurtz’s station to find a fence decorated with human heads.', 'وصلوا محطة كورتز ولاقوا سور متزين بجماچم بشر.']
      ],
      words: { fog: 'ضباب', drums: 'طبول', shackled: 'مقيّد', conquered: 'مقهور', whistle: 'صفير', hopeless: 'بلا أمل' },
      quiz: [
        { q: 'المركب كان بتمشي إزاي في الضباب؟', o: ['By sound', 'By map', 'By radio', 'By luck'], a: 0, why: 'الجملة الأولى: the fog was so thick that the boat moved by sound.' },
        { q: 'مين اللي اتقتل في الهجوم؟', o: ['The man steering the boat', 'Kurtz', 'Marlow', 'The manager'], a: 0, why: 'الجملة الخامسة: the man steering the boat was killed.' },
        { q: 'لاقوا إيه عند محطة كورتز؟', o: ['A fence with human heads', 'A big house', 'A church', 'A garden'], a: 0, why: 'الجملة الأخيرة: a fence decorated with human heads.' }
      ]
    },
    {
      title: 'الكلمة', titleEn: 'The Word',
      lines: [
        ['Kurtz was dying, and he was still eloquent.', 'كورتز كان بيموت، وكان لسه بيتكلم ببلاغة.'],
        ['He had written a report for a society that wanted to improve the lives of the people he was robbing.', 'كان كاتب تقرير لجمعية عايزة تحسّن حياة الناس اللي هو كان بيسرقهم.'],
        ['The report ended with a note in his own hand: "Exterminate all the brutes."', 'التقرير خلص بملاحظة بخطه: "اقضوا على كل الوحوش."'],
        ['"You do not talk about such things," the manager said. "It is bad for business."', '"مينفعش تتكلم في حاجات زي كده"، المدير قال. "وحش للبيزنس."'],
        ['Marlow looked at the man and understood that the darkness was not in the forest.', 'مارلو بص للراجل وفهم إن الظلام مش في الغابة.'],
        ['It was in the room, in the ledgers, in the polite sentences of people who never lied and never told the truth.', 'كان في الأوضة، في الدفاتر، في الجمل المؤدبة لناس عمرهم ما كدبوا وعمرهم ما قالوا الحقيقة.'],
        ['Kurtz whispered something as he died, and Marlow heard it.', 'كورتز همس بحاجة وهو بيموت، ومارلو سمعها.'],
        ['"The horror! The horror!"', '"الرعب! الرعب!"'],
        ['Years later, Kurtz’s intended asked Marlow what his last words were.', 'سنين بعدها، خطيبة كورتز سألت مارلو آخر كلامه كان إيه.'],
        ['He could have said the truth. He said: "Your name."', 'كان يقدر يقول الحقيقة. قال: "اسمك."'],
        ['"It seemed to me," he said, "that nothing could be worse than a lie told to a woman in mourning."', '"حسيته"، قال، "إن مفيش حاجة أسوأ من كدبة تتقال لست في حزنها."']
      ],
      words: { eloquent: 'بليغ', robbing: 'بيسرق', exterminate: 'يقضي على', brutes: 'وحوش', whispered: 'همس', mourning: 'حزن' },
      quiz: [
        { q: 'تقرير كورتز خلص بإيه؟', o: ['Exterminate all the brutes', 'Help these people', 'Build more schools', 'Send more ivory'], a: 0, why: 'الجملة الثالثة: Exterminate all the brutes.' },
        { q: 'مارلو فهم إن الظلام فين؟', o: ['In the room and the ledgers', 'In the forest only', 'In the river', 'In the drums'], a: 0, why: 'الجملتان الخامسة والسادسة: the darkness was not in the forest. It was in the room, in the ledgers.' },
        { q: 'مارلو قال آخر كلام كورتز إيه؟', o: ['Your name', 'The horror', 'Nothing', 'Go home'], a: 0, why: 'الجملة العاشرة: He said: Your name.' }
      ]
    }
  ]
});

window.HEKAYA_STORIES.push({
  id: 'c1-3', level: 'C1', title: 'موبي ديك', titleEn: 'Moby Dick', emoji: '🐋', minutes: 9,
  about: 'قبطان بيدور على حوت أبيض ضخم انتقم منه. رحلة صيد بتبقى رحلة انتقام، والطاقم كله بيدفع التمن.',
  dict: { whale: 'حوت', captain: 'قبطان', ship: 'سفينة', revenge: 'انتقام', sea: 'بحر', crew: 'طاقم' },
  chapters: [
    {
      title: 'السفينة', titleEn: 'The Ship',
      lines: [
        ['I went to sea because I had nothing better to do, and because water is honest about its dangers.', 'رحت البحر لأن مكانش عندي حاجة أحسن أعملها، ولأن المية صريحة في مخاطرها.'],
        ['In Nantucket I found the Pequod, an old ship with a strange crew and a captain I did not meet for weeks.', 'في نانتوكيت لاقيت البيكود، سفينة قديمة بطاقم غريب وقبطان مقابلتوش أسابيع.'],
        ['The captain was Ahab, and he had lost a leg to a white whale.', 'القبطان كان أهاب، وخسر رجله بسبب حوت أبيض.'],
        ['When he finally stood on deck, he held a stick made of whalebone and spoke like a preacher.', 'لما وقف على السطح في الآخر، كان ماسك عصاية من عضم حوت واتكلم زي واعظ.'],
        ['"The whale that took my leg is called Moby Dick," he said.', '"الحوت اللي خد رجلي اسمه موبي ديك"، قال.'],
        ['He nailed a gold coin to the mast and promised it to the man who saw the whale first.', 'دق عملة دهب في الصاري ووعد بيها اللي يشوف الحوت الأول.'],
        ['"It is not a whale," said Starbuck, the first mate. "It is revenge."', '"ده مش حوت"، ستارباك، اللي جنبه، قال. "ده انتقام."'],
        ['"All my means are sane," Ahab answered. "My motive and my object are mad."', '"كل وسايلي عاقلة"، أهاب رد. "دافعي وهدفي مجانين."'],
        ['The crew shouted, and the ship left the harbour with a wind that felt like an agreement.', 'الطاقم زعق، والسفينة سابت المينا بهوا حس إنه اتفاق.']
      ],
      words: { honest: 'صريح', harbour: 'مينا', mast: 'صاري', revenge: 'انتقام', motive: 'دافع', mad: 'مجنون' },
      quiz: [
        { q: 'أهاب خسر إيه؟', o: ['His leg', 'His ship', 'His son', 'His money'], a: 0, why: 'الجملة الثالثة: he had lost a leg to a white whale.' },
        { q: 'عملة الدهب كانت لمين؟', o: ['Whoever saw the whale first', 'The best sailor', 'The captain', 'The cook'], a: 0, why: 'الجملة السادسة: promised it to the man who saw the whale first.' },
        { q: 'أهاب قال إيه عن هدفه؟', o: ['My motive and my object are mad', 'It is a simple job', 'It is for money', 'It is for the crew'], a: 0, why: 'الجملة الثامنة: My motive and my object are mad.' }
      ]
    },
    {
      title: 'الصيد', titleEn: 'The Hunt',
      lines: [
        ['They hunted whales for months, and the decks ran with oil and blood.', 'صادوا حيتان شهور، والسطح كان بيجري فيه زيت ودم.'],
        ['The men worked, sang and feared their captain in the same breath.', 'الرجالة اشتغلوا، غنّوا، وخافوا من قبطانهم في نفس النفس.'],
        ['Queequeg, my friend and harpooner, carved his own coffin and kept it as a chest.', 'كوي كويج، صاحبي ورمّاح الحيتان، نقش تابوته بنفسه وخلاه صندوق.'],
        ['A young boy named Pip fell into the sea and came back mad, and nobody was surprised.', 'ولد صغير اسمه بيب وقع في البحر ورجع مجنون، ومحدش اتفاجئ.'],
        ['Ahab spoke to the whale as if it could hear him, and he spoke to no one else.', 'أهاب كان بيكلم الحوت كأنه بيسمعه، ومكانش بيكلم حد تاني.'],
        ['"I would strike the sun if it insulted me," he said one night.', '"كنت هضرب الشمس لو أهانتني"، قال ليلة.'],
        ['Starbuck asked him what he would do when the whale was dead.', 'ستارباك سأله هيعمل إيه لما الحوت يموت.'],
        ['"Then the prophecy will be complete," Ahab said, and would not say more.', '"ساعتها النبوءة تبقى كاملة"، أهاب قال، ومردش يزيد.']
      ],
      words: { hunted: 'صادوا', harpooner: 'رمّاح', coffin: 'تابوت', prophecy: 'نبوءة', insulted: 'أهانت', complete: 'كاملة' },
      quiz: [
        { q: 'كوي كويج عمل إيه؟', o: ['He carved his own coffin', 'He left the ship', 'He became captain', 'He sold the gold coin'], a: 0, why: 'الجملة الثالثة: carved his own coffin.' },
        { q: 'بيب حصل له إيه؟', o: ['He fell into the sea and came back mad', 'He found the whale', 'He became the captain', 'He went home'], a: 0, why: 'الجملة الرابعة: Pip fell into the sea and came back mad.' },
        { q: 'ستارباك سأل أهاب إيه؟', o: ['What he would do when the whale was dead', 'Where the ship was going', 'How much money he had', 'When they would go home'], a: 0, why: 'الجملة السابعة: asked him what he would do when the whale was dead.' }
      ]
    },
    {
      title: 'اليوم الثالث', titleEn: 'The Third Day',
      lines: [
        ['On the third day, the white whale turned and came at the ship.', 'في اليوم التالت، الحوت الأبيض لِف وجه على السفينة.'],
        ['It was not an animal any more; it was a fact that had been waiting.', 'مكانش حيوان خلاص؛ كان حقيقة كانت مستنية.'],
        ['The boats were broken, and the men were thrown into the sea.', 'المراكب اتكسرت، والرجالة اترموا في البحر.'],
        ['Ahab drove his harpoon into the whale and caught his own line around his neck.', 'أهاب غز رمحه في الحوت ولف الحبل حوالين رقبته.'],
        ['"Towards thee I roll, thou all-destroying but unconquering whale," he cried, and was gone.', '"نحوك بتدحرج، يا حوت مدمّر لكل حاجة ومش مقهور"، زعق، ومشي.'],
        ['The ship went down, and the sea closed over it as if nothing had happened.', 'السفينة غرقت، والبحر قفل عليها كأن مفيش حاجة حصلت.'],
        ['Only one man lived, and he lived on a coffin that had been made for another man.', 'راجل واحد عاش، وعاش على تابوت كان اتعمل لراجل تاني.'],
        ['"And I only am escaped alone to tell thee," he said.', '"وأنا بس نجيت لوحدي عشان أحكيلك"، قال.'],
        ['The sea is still there, and it does not remember what it takes.', 'البحر لسه هناك، ومش فاكر اللي بياخده.']
      ],
      words: { turned: 'لِف', harpoon: 'رمح', line: 'حبل', unconquering: 'مش مقهور', escaped: 'نجا', remember: 'فاكر' },
      quiz: [
        { q: 'الحوت عمل إيه في اليوم التالت؟', o: ['It came at the ship', 'It swam away', 'It died at once', 'It helped the men'], a: 0, why: 'الجملة الأولى: the white whale turned and came at the ship.' },
        { q: 'أهاب غز رمحه فين؟', o: ['Into the whale', 'Into the ship', 'Into the sea', 'Into the mast'], a: 0, why: 'الجملة الرابعة: Ahab drove his harpoon into the whale.' },
        { q: 'الراجل اللي عاش عاش على إيه؟', o: ['A coffin', 'A boat', 'A door', 'A box of wood'], a: 0, why: 'الجملة السابعة: he lived on a coffin.' }
      ]
    }
  ]
});

window.HEKAYA_STORIES.push({
  id: 'c1-4', level: 'C1', title: 'كبرياء وتحامل', titleEn: 'Pride and Prejudice', emoji: '💌', minutes: 8,
  about: 'بنت ذكية وراجل متكبر في الريف الإنجليزي. الحكم الأول بيطلع غلط، والاكتشاف بيتطلب شجاعة واعتراف.',
  dict: { proud: 'متكبر', marriage: 'جواز', letter: 'جواب', money: 'فلوس', mistake: 'غلط', opinion: 'رأي' },
  chapters: [
    {
      title: 'أول رأي', titleEn: 'The First Opinion',
      lines: [
        ['It is a truth universally acknowledged that a single man with a good fortune must be in want of a wife, or at least of neighbours who think so.', 'حقيقة معترف بيها عالميًا إن الراجل الأعزب اللي عنده ثروة لازم يكون محتاج مرات، أو على الأقل جيران فاكرين كده.'],
        ['Mr Bingley arrived in the neighbourhood, and Mrs Bennet had five daughters and no son.', 'مستر بينجلي وصل الحي، وميسز بينيت عندها خمس بنات وملهمش ولد.'],
        ['At the first dance, Bingley liked Jane Bennet, and his friend Mr Darcy refused to dance with anyone.', 'في أول رقصة، بينجلي عجب بجين بينيت، وصاحبه مستر دارسي رفض يرقص مع حد.'],
        ['"She is tolerable," he said of Elizabeth, "but not handsome enough to tempt me."', '"هي مقبولة"، قال عن إليزابيث، "لكنها مش جميلة كفاية تجذبني."'],
        ['Elizabeth heard him, and laughed at him, and decided he was the worst man in England.', 'إليزابيث سمعته، وضحكت عليه، وقررت إنه أوحش راجل في إنجلترا.'],
        ['"I could easily forgive his pride," she said, "if he had not mortified mine."', '"كنت أسامحه على كبرياءه بسهولة"، قالت، "لو مكانش جرح كبريائي."'],
        ['Mr Wickham then told her a sad story about Darcy, and she believed every word of it.', 'مستر ويكهام بعدها حكالها قصة حزينة عن دارسي، وهي صدقت كل كلمة.'],
        ['This is how opinions are made: quickly, pleasantly, and usually wrong.', 'كده بتتعمل الآراء: بسرعة، وبشكل مريح، وبتطلع غلط في الغالب.']
      ],
      words: { acknowledged: 'معترف', fortune: 'ثروة', tolerable: 'مقبولة', mortified: 'جرح', pride: 'كبرياء', opinions: 'آراء' },
      quiz: [
        { q: 'دارسي قال إيه عن إليزابيث؟', o: ['She is tolerable but not handsome enough to tempt me', 'She is beautiful', 'She dances well', 'She is clever'], a: 0, why: 'الجملة الرابعة: She is tolerable… not handsome enough to tempt me.' },
        { q: 'إليزابيث قررت إيه؟', o: ['He was the worst man in England', 'He was shy', 'He was poor', 'He was a good friend'], a: 0, why: 'الجملة الخامسة: decided he was the worst man in England.' },
        { q: 'ويكهام عمل إيه؟', o: ['He told her a sad story about Darcy', 'He danced with Jane', 'He left the country', 'He proposed to her'], a: 0, why: 'الجملة السابعة: told her a sad story about Darcy.' }
      ]
    },
    {
      title: 'الجواب', titleEn: 'The Letter',
      lines: [
        ['Darcy proposed to Elizabeth, and he did it badly.', 'دارسي طلب إليزابيث للجواز، وعملها بشكل وحش.'],
        ['He spoke about her family’s low connections for ten minutes before he spoke about love.', 'اتكلم عن عيلة إليزابيث الواطية عشر دقايق قبل ما يتكلم عن الحب.'],
        ['She refused him, and she told him exactly why: his pride, his interference, his treatment of Wickham.', 'هي رفضته، وقالتله بالظبط ليه: كبرياءه، تدخله، ومعاملته لويكهام.'],
        ['The next morning he gave her a letter, and left without waiting for an answer.', 'تاني يوم الصبح إداها جواب، ومشي من غير ما يستنى رد.'],
        ['In the letter, he explained that Wickham had tried to marry his fifteen-year-old sister for her money.', 'في الجواب، شرح إن ويكهام حاول يتجوز أخته اللي عندها خمسطاشر سنة عشان فلوسها.'],
        ['He had also paid Wickham to leave, and had never told anyone.', 'كمان دفع لويكهام يمشي، وعمره ما قال لحد.'],
        ['"How despicably I have acted," Elizabeth said to herself.', '"قد إيه تصرفت بشكل وضيع"، إليزابيث قالت لنفسها.'],
        ['She read the letter four times, and each time she believed it more and herself less.', 'قرت الجواب أربع مرات، وكل مرة كانت بتصدقه أكتر وتصدق نفسها أقل.'],
        ['"Till this moment, I never knew myself," she said.', '"لحد اللحظة دي، عمري ما عرفت نفسي"، قالت.']
      ],
      words: { proposed: 'طلب الجواز', connections: 'معارف العيلة', interference: 'تدخل', despicably: 'بشكل وضيع', believed: 'صدقت', knew: 'عرفت' },
      quiz: [
        { q: 'دارسي اتكلم عن إيه الأول؟', o: ['Her family’s low connections', 'His money', 'The weather', 'Her sisters'], a: 0, why: 'الجملة الثانية: He spoke about her family’s low connections.' },
        { q: 'دارسي عمل إيه تاني يوم؟', o: ['He gave her a letter and left', 'He proposed again', 'He left England', 'He apologised in public'], a: 0, why: 'الجملة الرابعة: he gave her a letter, and left.' },
        { q: 'إليزابيث قالت إيه عن نفسها؟', o: ['I never knew myself', 'I was right', 'I will never marry', 'He is a fool'], a: 0, why: 'الجملة الأخيرة: Till this moment, I never knew myself.' }
      ]
    },
    {
      title: 'التغيير', titleEn: 'The Change',
      lines: [
        ['Months later, Elizabeth visited Pemberley, Darcy’s house, believing he was away.', 'شهور بعدها، إليزابيث زارت بيمبرلي، بيت دارسي، وهي فاكرة إنه مسافر.'],
        ['The housekeeper described him as the best master she had ever had.', 'مدبرة البيت وصفته كأحسن سيد اشتغلت معاه.'],
        ['Then Darcy appeared, and he was polite, quiet and entirely different from the man she remembered.', 'بعدها دارسي ظهر، وكان مؤدب وهادي ومختلف تمامًا عن الراجل اللي فاكراه.'],
        ['That night, news came that Lydia, her youngest sister, had run away with Wickham.', 'الليلة دي، وصل خبر إن ليديا، أصغر أخواتها، هربت مع ويكهام.'],
        ['The family’s name was ruined, and Elizabeth cried in front of Darcy without meaning to.', 'اسم العيلة اتبهدل، وإليزابيث عيّطت قدام دارسي من غير ما تقصد.'],
        ['Darcy found Wickham, paid his debts, bought him a place in the army and made him marry Lydia.', 'دارسي لاقي ويكهام، دفع ديونه، اشتراله مكان في الجيش، وخلاه يتجوز ليديا.'],
        ['He asked that nobody tell Elizabeth.', 'طلب إن محدش يقول لإليزابيث.'],
        ['She learned it from her aunt, and then she understood what she had refused.', 'هي عرفت من خالتها، وبعدها فهمت هي رفضت إيه.'],
        ['"You taught me a lesson," she told him later. "I was wrong about you from the first evening."', '"إنت علمتني درس"، قالتله بعدها. "أنا كنت غلطانة فيك من أول مسا."'],
        ['"And I was wrong about myself," he said.', '"وأنا كنت غلطان في نفسي"، قال.'],
        ['They married in the autumn, and neither of them ever described it as a victory.', 'اتجوزوا في الخريف، ومحدش فيهم وصف الجواز كإنه انتصار.']
      ],
      words: { housekeeper: 'مدبرة البيت', ruined: 'اتبهدل', debts: 'ديون', refused: 'رفضت', victory: 'انتصار', lesson: 'درس' },
      quiz: [
        { q: 'مدبرة البيت وصفت دارسي إزاي؟', o: ['The best master she had ever had', 'Very difficult', 'Always away', 'Very rich'], a: 0, why: 'الجملة الثانية: the best master she had ever had.' },
        { q: 'مين هرب مع ويكهام؟', o: ['Lydia', 'Jane', 'Elizabeth', 'Her aunt'], a: 0, why: 'الجملة الرابعة: Lydia… had run away with Wickham.' },
        { q: 'دارسي عمل إيه عشان العيلة؟', o: ['He found Wickham and made him marry Lydia', 'He gave them money and left', 'He told everyone the truth', 'He did nothing'], a: 0, why: 'الجملة السادسة: Darcy found Wickham, paid his debts… made him marry Lydia.' }
      ]
    }
  ]
});
