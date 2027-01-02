/* Let's English — grammar pathway (our own explanations, Egyptian Arabic)
   ملاحظة: النصوص مكتوبة بحيث أي كلمة إنجليزي تبقى جوه bdi واحد، عشان العربي ما يتلخبطش. */
window.HEKAYA_GRAMMAR = [
  {
    id: 'g1', level: 'A1', ar: 'المضارع البسيط', en: 'Present simple', bubble: 'Present',
    blurb: 'الحاجة اللي بتعملها كل يوم أو كل أسبوع.',
    points: [
      'مع he و she و it بنزوّد حرف s على الفعل: works, drinks, reads.',
      'النفي بنستخدم فيه don\'t أو doesn\'t وبعدهم الفعل الأصلي من غير s.',
      'السؤال يبدأ بـ Do أو Does، والفعل يفضل زي ما هو.'
    ],
    examples: [
      ['She drinks tea every morning.', 'هي بتشرب شاي كل صباح.'],
      ['I don\'t work on Friday.', 'أنا مش بشتغل يوم الجمعة.'],
      ['Does he live near the river?', 'هو ساكن قريب من النهر؟']
    ]
  },
  {
    id: 'g2', level: 'A1', ar: 'أدوات التنكير والتعريف', en: 'a / an / the', bubble: 'a / an / the',
    blurb: 'a و an لأي حاجة أول مرة، و the للحاجة المعروفة.',
    points: [
      'بنجيب a قبل الحرف الساكن، و an قبل حرف متحرك زي a book و an apple.',
      'the بنستخدمها لما الحاجة بقت معروفة أو اتكلمنا عنها قبل كده.',
      'مع الجمع العام بنحذف الأداة خالص: Books are heavy.'
    ],
    examples: [
      ['I saw a man near the gate.', 'شفت راجل قريب من البوابة.'],
      ['She is an artist.', 'هي فنانة.'],
      ['The letter arrived late.', 'الخطاب وصل متأخر.']
    ]
  },
  {
    id: 'g3', level: 'A2', ar: 'الماضي البسيط', en: 'Past simple', bubble: 'Past',
    blurb: 'حكاية حصلت وخلصت في وقت معروف.',
    points: [
      'الأفعال العادية بنزوّد عليهم ed زي walk, play, want.',
      'الأفعال الشاذة بتتغير خالص زي go, see, take.',
      'النفي والسؤال بـ did وبعدها الفعل الأصلي: I didn\'t go / Did you see?'
    ],
    examples: [
      ['We walked home in the rain.', 'مشينا للبيت في المطر.'],
      ['He took the last train.', 'هو خد آخر قطار.'],
      ['Did they finish the work?', 'هما خلصوا الشغل؟']
    ]
  },
  {
    id: 'g4', level: 'A2', ar: 'المقارنة والتفضيل', en: 'Comparatives & superlatives', bubble: 'Compare',
    blurb: 'توصف حاجة مقابل حاجة، وأكتر واحدة في المجموعة.',
    points: [
      'الكلمة القصيرة بتاخد er وللتفضيل est زي big, bigger, biggest.',
      'الكلمة الطويلة بنحط قبلها more وللتفضيل most زي more careful.',
      'بنستخدم than في المقارنة، و the قبل التفضيل.'
    ],
    examples: [
      ['This road is shorter than the other one.', 'الطريق ده أقصر من التاني.'],
      ['She is the most patient person here.', 'هي أكتر شخص صبور هنا.'],
      ['My room is smaller than yours.', 'أوضتي أصغر من أوضتك.']
    ]
  },
  {
    id: 'g5', level: 'B1', ar: 'المضارع التام', en: 'Present perfect', bubble: 'Perfect',
    blurb: 'حاجة بدأت قبل كده ولسه لها أثر دلوقتي.',
    points: [
      'بنجيب have أو has مع التصريف الثالث: I have finished.',
      'for بتيجي مع المدة زي for three years، و since مع نقطة البداية زي since 2020.',
      'just و already في الإيجاب، و yet في النفي والسؤال.'
    ],
    examples: [
      ['I have lived here for six years.', 'أنا ساكن هنا من ست سنين.'],
      ['She has just sent the message.', 'هي لسه باعتة الرسالة.'],
      ['We haven\'t decided yet.', 'إحنا لسه مقررناش.']
    ]
  },
  {
    id: 'g6', level: 'B1', ar: 'الجمل الشرطية', en: 'Conditionals', bubble: 'If',
    blurb: 'لو كذا يحصل كذا — احتمال، أو خيال.',
    points: [
      'الشرط الأول احتمال: If it rains, we will stay.',
      'الشرط التاني خيال في الحاضر: If I had time, I would read more.',
      'مش بنستخدم will بعد if في نفس الجملة الشرطية.'
    ],
    examples: [
      ['If you call me, I will answer.', 'لو كلمتني هرد.'],
      ['If I knew the answer, I would tell you.', 'لو كنت أعرف الإجابة كنت قلتلك.'],
      ['She would travel if she had the money.', 'كانت هتسافر لو كان معاها الفلوس.']
    ]
  },
  {
    id: 'g7', level: 'B2', ar: 'المبني للمجهول', en: 'Passive voice', bubble: 'Passive',
    blurb: 'لما الفاعل مش مهم، أو مش معروف.',
    points: [
      'بنجيب be مع التصريف الثالث: The bridge was built in 1890.',
      'الزمن بيتحدد من شكل be زي is built و was built و has been built.',
      'لو محتاجين نقول مين عملها بنجيب by بعده.'
    ],
    examples: [
      ['The letter was written by hand.', 'الخطاب اتكتب بالإيد.'],
      ['English is spoken in many countries.', 'الإنجليزي بيتكلم في بلاد كتير.'],
      ['The road has been closed all week.', 'الطريق مقفول طول الأسبوع.']
    ]
  },
  {
    id: 'g8', level: 'B2', ar: 'جمل الوصل', en: 'Relative clauses', bubble: 'who / which',
    blurb: 'توصل معلومة إضافية من غير جملة جديدة.',
    points: [
      'who للناس، و which للحاجات، و that للاتنين في الكلام العادي.',
      'whose للملكية زي the man whose car was stolen.',
      'لو المعلومة مش أساسية بنحطها بين فاصلتين.'
    ],
    examples: [
      ['The woman who called you is my sister.', 'الست اللي كلمتك أختي.'],
      ['This is the book which changed my mind.', 'ده الكتاب اللي غيّر رأيي.'],
      ['I met a writer whose stories I love.', 'قابلت كاتب بحب قصصه.']
    ]
  },
  {
    id: 'g9', level: 'C1', ar: 'القلب في الجملة', en: 'Inversion', bubble: 'Inversion',
    blurb: 'تقديم كلمة قوية في أول الجملة يقلب ترتيب الفعل.',
    points: [
      'لما نبدأ بالنفي بنقلب ترتيب الفعل: Never have I seen such a thing.',
      'نفس الحكاية مع Not only في أول الجملة، ومع Rarely.',
      'الأسلوب ده للكتابة الجدية والتأكيد، مش للكلام اليومي.'
    ],
    examples: [
      ['Never have I read a clearer explanation.', 'عمري ما قريت شرح أوضح من كده.'],
      ['Not only did she arrive late, but she also forgot the file.', 'مش بس وصلت متأخرة، كمان نسيت الملف.'],
      ['Rarely does he speak in public.', 'نادرًا ما بيتكلم قدام الناس.']
    ]
  },
  {
    id: 'g10', level: 'C1', ar: 'التعبير عن الندم والاستنتاج', en: 'Modal perfects', bubble: 'should have',
    blurb: 'تراجع حاجة فاتت: كان لازم، كان ممكن، غالبًا حصل.',
    points: [
      'بنجيب should have مع التصريف الثالث، ومعناها كان لازم تعملها ومعملتهاش.',
      'could have معناها كان ممكن، و must have معناها غالبًا حصلت.',
      'needn\'t have معناها عملتها وكان مش لازم.'
    ],
    examples: [
      ['I should have checked the address.', 'كان لازم أتأكد من العنوان.'],
      ['She must have missed the bus.', 'غالبًا فاتتها الأتوبيس.'],
      ['We needn\'t have waited so long.', 'مكانش لازم نستنى كل ده.']
    ]
  }
];
