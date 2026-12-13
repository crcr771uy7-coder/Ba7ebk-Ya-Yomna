const siteData = {
  names: {
    first: "أحمد",
    second: "يُمنى",
    firstNickname: "حموكشتي",
    secondNickname: "يُنوشتي"
  },

  dates: {
    start: "2026-11-11T00:00:00",
    firstMessage: "2026-11-11T00:00:00",
    firstOuting: "2026-12-10T00:00:00",
    anniversary: "2027-11-11T00:00:00"
  },

  firstMeeting: "لسه نكتب تفاصيل أول لقاء هنا…",

  memories: {
    firstMessage: "أول رسالة كانت بحبك",
    firstOuting: "10 ديسمبر 2026 — أجمل خروجة",
    favorite: "أول مرة يُمنى قالت لأحمد بحبك بصوتها"
  },

  creationDate: "2026-12-13",
  version: "3.0.0",

  timeline: [
    {
      id: "tl-start",
      icon: "spark",
      date: "2026-11-11T00:00:00",
      title: "بداية الحكاية",
      description: "اليوم اللي اتكتبت فيه أول صفحة في حكاية أحمد ويُمنى."
    },
    {
      id: "tl-first-msg",
      icon: "mail",
      date: "2026-11-11T00:00:00",
      title: "أول رسالة — «بحبك»",
      description: "أول رسالة كانت بحبك، ومن وقتها والكلمة دي بقى ليها طعم تاني."
    },
    {
      id: "tl-first-meeting",
      icon: "compass",
      date: null,
      title: "أول لقاء",
      description: "لسه نكتب تفاصيل أول لقاء هنا…"
    },
    {
      id: "tl-first-outing",
      icon: "calendar",
      date: "2026-12-10T00:00:00",
      title: "أول خروجة",
      description: "10 ديسمبر 2026 — أجمل خروجة وضحكة من القلب فضلت في البال."
    },
    {
      id: "tl-first-voice",
      icon: "heart",
      date: null,
      title: "أول «بحبك» بصوتها",
      description: "أول مرة يُمنى قالت لأحمد بحبك بصوتها — لحظة ما تتنسيش أبدًا."
    },
    {
      id: "tl-future",
      icon: "star",
      date: null,
      title: "لسه الجاي أحلى",
      description: "حكايتنا لسه بتكبر، ومستنينا أيام جاية كلها طمأنينة وحب وذكريات سوا."
    }
  ],

  galleryCategories: [
    { id: "all", label: "الكل" },
    { id: "moments", label: "أجمل اللحظات" },
    { id: "outings", label: "الخروجات" },
    { id: "spontaneous", label: "العفوية" },
    { id: "special", label: "خاصة" }
  ],

  gallery: [
    {
      src: "",
      caption: "بداية حكايتنا — 11 نوفمبر 2026",
      category: "special",
      motif: "heart"
    },
    {
      src: "",
      caption: "أول رسالة كانت بحبك",
      category: "moments",
      motif: "rose"
    },
    {
      src: "",
      caption: "10 ديسمبر 2026 — أجمل خروجة",
      category: "outings",
      motif: "heart"
    },
    {
      src: "",
      caption: "ضحكة عفوية من غير ترتيب",
      category: "spontaneous",
      motif: "rose"
    },
    {
      src: "",
      caption: "لحظة أول «بحبك» بصوت يُنوشتي",
      category: "special",
      motif: "heart"
    },
    {
      src: "",
      caption: "تفاصيل صغيرة بتفرق في يومنا",
      category: "moments",
      motif: "rose"
    },
    {
      src: "",
      caption: "مشوار جاي لسه هنصوره سوا",
      category: "outings",
      motif: "heart"
    },
    {
      src: "",
      caption: "صورة عفوية بنحتفظ بيها للذكرى",
      category: "spontaneous",
      motif: "rose"
    }
  ],

  messageCategories: [
    { id: "all", label: "الكل" },
    { id: "fromAhmed", label: "رسائل من أحمد ليُمنى" },
    { id: "longing", label: "رسائل اشتياق" },
    { id: "morning", label: "صباح الخير" },
    { id: "bedtime", label: "قبل النوم" },
    { id: "apology", label: "اعتذار ومصالحة" },
    { id: "support", label: "دعم وتشجيع" },
    { id: "firstLove", label: "رسائل عن أول «بحبك»" },
    { id: "memoriesMsg", label: "رسائل عن الذكريات" },
    { id: "shortMsg", label: "رسائل قصيرة" },
    { id: "longMsg", label: "رسائل طويلة ومؤثرة" }
  ],

  messages: [
    // 1. رسائل من أحمد ليُمنى (7)
    { id: "m01", category: "fromAhmed", text: "يا يُنوشتي، وجودك في حياتي خلّى كل حاجة عادية تبقى ليها معنى مختلف وجميل." },
    { id: "m02", category: "fromAhmed", text: "أنا مش بس بحبك يا يُمنى، أنا مطمن معاكِ وحاسس إني في مكاني الصح." },
    { id: "m03", category: "fromAhmed", text: "حموكشتي دايمًا فخور بيكِ، وبقلبك الطيب اللي بيعرف يفرّح اللي حواليه بكلمة واحدة." },
    { id: "m04", category: "fromAhmed", text: "مهما اليوم كان زحمة، أول ما بشوف اسمك على الموبايل برتاح وببتسم غصب عني." },
    { id: "m05", category: "fromAhmed", text: "عايزك دايمًا عارفة إن في ضهرك راجل بيحبك بجد وبيحترمك قبل أي حاجة." },
    { id: "m06", category: "fromAhmed", text: "انتِ أحلى صدفة حصلت لي، وأحلى اختيار بختاره كل يوم من غير تردد." },
    { id: "m07", category: "fromAhmed", text: "لو خيروني أبدأ كل أيامي من جديد، هختار برضه نفس البداية اللي جابتك ليا." },

    // 2. رسائل اشتياق (6)
    { id: "m08", category: "longing", text: "وحشتيني بطريقة هادية بس مالية كل تفصيلة في يومي." },
    { id: "m09", category: "longing", text: "الوقت اللي مش بكلمك فيه بحسه طويل شوية، كإن الساعة بتستنى صوتك عشان تمشي." },
    { id: "m10", category: "longing", text: "مستني الخروجة الجاية عشان أشوف ضحكتك قصادي مش بس أتخيلها." },
    { id: "m11", category: "longing", text: "كل ما أسمع حاجة حلوة أو أشوف منظر يفتح النفس، أول حد بيجي في بالي هو انتِ." },
    { id: "m12", category: "longing", text: "اشتقت لكلامنا العفوي اللي بيبدأ بسؤال بسيط ويسرح بينا بالساعات." },
    { id: "m13", category: "longing", text: "حتى وإحنا متكلمين من شوية، لسه بحس إني عايز أطمن عليكِ تاني." },

    // 3. صباح الخير (6)
    { id: "m14", category: "morning", text: "صباح الخير يا أجمل بداية لليوم، يا رب يومك يبقى خفيف ومليان أخبار تفرحك." },
    { id: "m15", category: "morning", text: "صباح النور على عيون يُنوشتي، ابدأي يومك بضحكة وافتكري إن في حد بيدعيلك من الصبح." },
    { id: "m16", category: "morning", text: "صباح الورد، حبيت أكون أول واحد يفكرك إنك جميلة وإن يومك هيبقى حلو زيك." },
    { id: "m17", category: "morning", text: "يا صباح الطمأنينة، قومي اشربي حاجة دافية وخلّي بالك على نفسك طول اليوم." },
    { id: "m18", category: "morning", text: "أحلى صباح ده اللي يبدأ برسالة منك، يوم سعيد عليكِ يا ست البنات." },
    { id: "m19", category: "morning", text: "صباح الرضا، لو أي حاجة ضايقتك النهاردة افتكري إني جنبك وفي صفك دايمًا." },

    // 4. قبل النوم (6)
    { id: "m20", category: "bedtime", text: "تصبحين على خير يا أهدى حاجة في يومي، نامي وانتِ مطمنة ومرتاحة البال." },
    { id: "m21", category: "bedtime", text: "قبل ما تنامي، سيبي أي تعب من اليوم ورا ظهرك، بكرة أحلى وإحنا سوا." },
    { id: "m22", category: "bedtime", text: "غطّي نفسك كويس وادعي قبل ما تنامي، وافتكري إني بحبك أكتر من امبارح." },
    { id: "m23", category: "bedtime", text: "نوم العوافي يا يُنوشتي، وجودك بيخلّيني أنام وأنا حاسس إن الدنيا بخير." },
    { id: "m24", category: "bedtime", text: "آخر فكرة قبل ما أغمض عيني هي انتِ، وأحلى دعوة ليكِ بالراحة والفرح." },
    { id: "m25", category: "bedtime", text: "ليلة هادية زيك، أحلام سعيدة لحد ما نتكلم الصبح إن شاء الله." },

    // 5. اعتذار ومصالحة (6)
    { id: "m26", category: "apology", text: "لو في لحظة زعلتك من غير قصد، حقك عليا يا يُمنى، زعلك غالي عليا وما يهونش." },
    { id: "m27", category: "apology", text: "أنا آسف لو اتكلمت بطريقة ما ريحتكيش، يهمني دايمًا إنك تكوني راضية ومبسوطة." },
    { id: "m28", category: "apology", text: "الاختلاف وارد، بس اللي مش وارد أبدًا إني أسيبك تنامي وانتِ متضايقة مني." },
    { id: "m29", category: "apology", text: "صلحك عندي بالدنيا، تعالي نتكلم بهدوء ونعدي أي سوء تفاهم من غير ما يشيل قلبنا حاجة." },
    { id: "m30", category: "apology", text: "كرامتك ومشاعرك عندي فوق أي نقاش، حقك على راسي يا أغلى الناس." },
    { id: "m31", category: "apology", text: "مفيش خصام يقدر يطوّل بينا، لأن حبنا أكبر بكتير من أي زعل لحظي." },

    // 6. دعم وتشجيع (6)
    { id: "m32", category: "support", text: "أنا واثق فيكِ وفي قدرتك تعدي أي خطوة صعبة، انتِ أقوى وأشطر مما تتخيلي." },
    { id: "m33", category: "support", text: "لو تعبتي في النص خدي نفس، أنا ماسك إيدك ومستنيكِ تكملي براحتك." },
    { id: "m34", category: "support", text: "فخور بكل خطوة بتحاولي فيها، حتى لو صغيرة، لأنك بتعملي اللي عليكِ وبإخلاص." },
    { id: "m35", category: "support", text: "ما تشيليش هم بكرة لوحدك، أي حاجة شاغلة بالك نقسمها بينا ونحلها سوا." },
    { id: "m36", category: "support", text: "ربنا يكتبلك التوفيق في كل طريق بتمشيه، ويدّيكِ على قد قلبك النقي." },
    { id: "m37", category: "support", text: "أيام الضغط بتعدي، واللي بيفضل هو تعبك اللي بيتحول لنجاح تفرحي بيه ونفرح بيه سوا." },

    // 7. رسائل عن أول «بحبك» (6)
    { id: "m38", category: "firstLove", text: "أول رسالة كانت «بحبك»، بس أثرها فضل مكمل في كل يوم جه بعدها." },
    { id: "m39", category: "firstLove", text: "عمري ما هنسى أول مرة قلتيلي «بحبك» بصوتك، الدنيا وقتها سكتت عشان أسمعك." },
    { id: "m40", category: "firstLove", text: "كلمة «بحبك» منك ما كانتش مجرد كلمة، كانت بداية عهد جديد بين حموكشتي ويُنوشتي." },
    { id: "m41", category: "firstLove", text: "كل ما أفتكر نبرة صوتك يوم ما قلتي بحبك، بحس نفس الدفا كإنها اتقالت دلوقتي." },
    { id: "m42", category: "firstLove", text: "في كلمات بنسمعها كتير، بس «بحبك» منك انتِ ليها تاريخ وبصمة في قلبي لوحدها." },
    { id: "m43", category: "firstLove", text: "أول «بحبك» في رسالتنا كانت الشرارة، وصوتك يومها كان أحلى موسيقى سمعتها." },

    // 8. رسائل عن الذكريات (6)
    { id: "m44", category: "memoriesMsg", text: "يوم 11 نوفمبر 2026 هيفضل تاريخ مميز في حياتي، يوم ما حكايتنا خدت اسمها وشكلها." },
    { id: "m45", category: "memoriesMsg", text: "خروجة 10 ديسمبر 2026 كانت أجمل خروجة عشان كل تفصيلة فيها كانت معاكِ." },
    { id: "m46", category: "memoriesMsg", text: "بحب أجمع ذكرياتنا الصغيرة كإنها صور متعلقة على حيطان قلبي." },
    { id: "m47", category: "memoriesMsg", text: "أجمل ما في ذكرياتنا إنها حقيقية وبسيطة، مفيهاش تصنّع وفيها راحة بال." },
    { id: "m48", category: "memoriesMsg", text: "كل صفحة فاضية في ألبومنا الجاي مستنية نكتبها بضحكة جديدة وخروجة أحلى." },
    { id: "m49", category: "memoriesMsg", text: "هيجي يوم ونقعد نقرا الكلام ده ونبتسم على قد إيه كنا صادقين من أول لحظة." },

    // 9. رسائل قصيرة (8)
    { id: "m50", category: "shortMsg", text: "انتِ أماني وراحتي." },
    { id: "m51", category: "shortMsg", text: "كل يوم بحبك أكتر من اللي قبله." },
    { id: "m52", category: "shortMsg", text: "وجودك كفاية يفرّح يومي." },
    { id: "m53", category: "shortMsg", text: "يُنوشتي، قلبك ده رزق." },
    { id: "m54", category: "shortMsg", text: "معاكِ كل حاجة بتبقى أهون." },
    { id: "m55", category: "shortMsg", text: "يا بختي بيكِ يا يُمنى." },
    { id: "m56", category: "shortMsg", text: "انتِ الحلو في كل تفاصيل يومي." },
    { id: "m57", category: "shortMsg", text: "دعوتي دايمًا: ربنا يديمك ليا." },

    // 10. رسائل طويلة ومؤثرة (6)
    { id: "m58", category: "longMsg", text: "يا يُمنى، أوقات كتير بقف أفكر في قد إيه الدنيا بتبقى ألطف لما يكون في حد فاهمك من غير ما تشرحي كتير. انتِ الشخص ده بالنسبالي. من يوم 11 نوفمبر، حسيت إن في باب طمأنينة اتفتح في حياتي، وكل يوم بيعدي بيثبتلي إن الاهتمام الحقيقي بيبان في التفاصيل البسيطة: سؤال في وقته، ضحكة تخفف تعب، واحترام يخلّينا نكبر سوا." },
    { id: "m59", category: "longMsg", text: "لو حد سألني إيه اللي اتغير فيا من ساعة ما عرفتك، هقوله إني بقيت أهدى وأسعد. بقيت أستنى الأيام الجاية بحماس عشان عارف إنك فيها. يا يُنوشتي، أوعدك إني هفضل أحافظ على قلبك، وأكون لك الصاحب والسند قبل أي لقب تاني، ونبني سوا حكاية نحكيها واحنا فخورين بكل تفصيلة فيها." },
    { id: "m60", category: "longMsg", text: "في حاجات في الحياة ما بتتقدرش بتمن، زي راحة البال لما تكلمي حد بتثقي فيه، أو لما تسمعي كلمة «بحبك» بصوت صادق يطمنك. يوم ما سمعتها من صوتك حسيت إن اللحظة دي تستاهل تتعاش مية مرة. ربنا يبارك لنا في أيامنا، ويخلينا دايمًا سبب فرحة وستر وسند لبعض." },
    { id: "m61", category: "longMsg", text: "ساعات اليوم بياخدنا في شغله وزحمته، بس لما برجع أفتكر خروجة 10 ديسمبر 2026، برجع أبتسم كإنها كانت امبارح. أجمل ما في القعدة معاكِ إن الوقت بيجري من غير ما نحس، والكلام ما بيخلصش، والسكوت نفسه مريح. نفسي نلف الدنيا سوا ونعمل ذكريات ملهاش آخر." },
    { id: "m62", category: "longMsg", text: "يمكن مش دايمًا الكلام بيعرف يعبّر عن كل اللي جوايا، بس الموقع ده معمول عشان يكون شاهد صغير على حاجة كبيرة أوي في قلبي. كل رسالة هنا وكل تفصيلة مكتوبة بحب، عشان في أي وقت تحسي إنك محتاجة تسمعي كلمة حلوة تفتحي وتلاقي حموكشتي بيكلمك." },
    { id: "m63", category: "longMsg", text: "يا رب السنين الجاية تعدي وإحنا ماسكين في إيد بعض بنفس الشغف والاحترام اللي بدأنا بيه. مهما الدنيا تغير فينا أو تشغلنا، هتفضلي انتِ المكان اللي برجعله عشان أستريح، والضحكة اللي بدور عليها في آخر كل يوم." }
  ],

  surprises: [
    {
      id: "s1",
      title: "رسالة",
      hint: "رسالة دافية ليكِ",
      kicker: "بطاقة ١ · رسالة",
      body: "حبي ليكِ مش مرتبط بمناسبة ولا وقت معين؛ انتِ في بالي في أبسط لحظات اليوم، وبحبك بكل هدوء وبكل صدق."
    },
    {
      id: "s2",
      title: "سر لطيف",
      hint: "حاجة ممكن ما تعرفيهاش",
      kicker: "بطاقة ٢ · سر لطيف",
      body: "السر الصغير إن أحمد بيبتسم لوحده قبل ما يفتح رسايلك أصلًا، لمجرد إن اسمك ظهر على الشاشة."
    },
    {
      id: "s3",
      title: "ذكرى",
      hint: "لقطة محفوظة في القلب",
      kicker: "بطاقة ٣ · ذكرى",
      body: "10 ديسمبر 2026 — أجمل خروجة؛ يوم حسينا فيه إن الوقت الحلو بيعدي بسرعة بس أثره بيفضل سنين."
    },
    {
      id: "s4",
      title: "رسالة مخصوصة ليُنوشتي",
      hint: "كلام طالع باسمك",
      kicker: "بطاقة ٤ · ليُنوشتي",
      body: "يا يُنوشتي، ضحكتك بتصلّح مزاج يوم كامل. خليكي دايمًا على طبيعتك، لأن طبيعتك هي أكتر حاجة خطفت قلبي."
    },
    {
      id: "s5",
      title: "رسالة من المستقبل",
      hint: "نظرة لأيامنا الجاية",
      kicker: "بطاقة ٥ · من المستقبل",
      body: "بنبص لورا النهاردة واحنا مبسوطين إننا اخترنا بعض يوم 11 نوفمبر، ولسه قدامنا رحلة أطول وأجمل بإذن الله."
    },
    {
      id: "s6",
      title: "وعد صغير",
      hint: "عهد بينا دايمًا",
      kicker: "بطاقة ٦ · وعد صغير",
      body: "أوعدك أسمعلك دايمًا باهتمام، وأحترم مشاعرك في الرضا والزعل، وما أخليش أي حاجة تقف بينا."
    },
    {
      id: "s7",
      title: "سبب من أسباب حبك",
      hint: "ليه بحبك؟",
      kicker: "بطاقة ٧ · سبب من أسباب حبك",
      body: "بحبك عشان قلبك حنين، وعشان وجودك بيدّي للدنيا لون هادي ومريح، وعشان معاكِ الكلام بيبقى أسهل بكتير."
    },
    {
      id: "s8",
      title: "مفاجأة عشوائية",
      hint: "تتغير مع كل مرة",
      kicker: "بطاقة ٨ · مفاجأة عشوائية",
      isRandom: true,
      pool: [
        "افتحي قسم الرسائل واقرئي أول رسالة تطلعلك، اعتبريها رسالة الساعة دي مخصوص ليكِ.",
        "فكرة حلوة للخروجة الجاية: ناخد صورة جديدة ونحطها في المعرض مكان أول كارت فاضي.",
        "دعوة من القلب: ربنا يسعد قلبك يا يُمنى ويجعل أيامنا كلها مودة ورحمة.",
        "تذكرة سريعة: أول مرة قلتي بحبك بصوتك لسه أجمل حاجة في ألبوم ذكريات حموكشتي.",
        "أمنية النهاردة: نفضل سند لبعض في كل خطوة جاية، الكبيرة قبل الصغيرة."
      ]
    }
  ],

  quizQuestions: [
    {
      question: "إيه كانت أول رسالة اتبعتت في حكايتنا؟",
      options: ["صباح الخير", "بحبك", "إزيك", "وحشتيني"],
      correctIndex: 1,
      explanation: "بالظبط! أول رسالة كانت «بحبك»، ومن يومها بدأت الحكاية."
    },
    {
      question: "إمتى بدأت حكاية أحمد ويُمنى؟",
      options: ["10 ديسمبر 2026", "13 ديسمبر 2026", "11 نوفمبر 2026", "1 يناير 2026"],
      correctIndex: 2,
      explanation: "صح! يوم 11 نوفمبر 2026 هو يوم البداية المميز."
    },
    {
      question: "إيه تاريخ أول خروجة في حكايتنا؟",
      options: ["11 نوفمبر 2026", "10 ديسمبر 2026", "15 ديسمبر 2026", "20 نوفمبر 2026"],
      correctIndex: 1,
      explanation: "مظبوط! أول خروجة كانت يوم 10 ديسمبر 2026."
    },
    {
      question: "أول خروجة موصوفة في الذكريات بإنها إيه؟",
      options: ["أطول خروجة", "أجمل خروجة", "أول سفرية", "أهدى يوم"],
      correctIndex: 1,
      explanation: "صح جدًا! 10 ديسمبر 2026 — أجمل خروجة."
    },
    {
      question: "إيه الذكرى المفضلة المذكورة في حكايتنا؟",
      options: [
        "أول مرة يُمنى قالت لأحمد بحبك بصوتها",
        "أول هدية اتقدمت",
        "أول فيلم اتفرجنا عليه",
        "أول مكالمة طويلة"
      ],
      correctIndex: 0,
      explanation: "إجابة مثالية! أول مرة يُمنى قالت لأحمد بحبك بصوتها هي الذكرى المفضلة."
    }
  ],

  secretLetter:
    "من يوم ما بدأت حكايتنا وأنا كل يوم بتأكد إن وجودك نعمة كبيرة في حياتي.\n\n" +
    "لسه فاكر أول «بحبك» وصلتني، وفاكر قد إيه قلبي فرح لما سمعتها بصوتك أول مرة؛ حسيت وقتها إن الكلام أخيرًا لقى صوته الحقيقي.\n\n" +
    "بالنسبالي الحب مش كلام كبير بيتقال في المناسبات وبس، الحب هو الاهتمام في التفاصيل الصغيرة، والاحترام اللي يحافظ على كرامة ومكانة كل واحد فينا، والسؤال اللي يطمنك إنك مش لوحدك أبدًا.\n\n" +
    "كل ذكرى عشناها لحد دلوقتي — وأولهم خروجة 10 ديسمبر 2026 — هي مجرد بداية لصفحات كتير حلوة لسه هنعيشها سوا.\n\n" +
    "ربنا يخليكِ ليا يا يُنوشتي، ويجعل الأيام القادمة كلها راحة بال، وضحك، وقرب ما ينتهيش.",

  defaultWishes: [
    { id: "w1", text: "نروح مكان جديد", done: false },
    { id: "w2", text: "نعمل ذكريات أكتر", done: false },
    { id: "w3", text: "نحتفظ بصور للحظات الحلوة", done: false },
    { id: "w4", text: "نحقق أحلامنا", done: false },
    { id: "w5", text: "نفضل سند لبعض", done: false }
  ],

  besideYouCards: [
    {
      prompt: "لو كنت جنبك دلوقتي…",
      body: "كنت طلبت حاجة دافية نشربها وقعدت أسمع تفاصيل يومك من أوله لآخره من غير ما أبص في الساعة."
    },
    {
      prompt: "لو كنت جنبك في لحظة تعب…",
      body: "كنت مسكت إيدك بهدوء وفكرتك إن كل حاجة هتعدي، وإني هنا ومش هسيبك تشيلي الهم لوحدك."
    },
    {
      prompt: "لو كنت جنبك في لحظة ضحك…",
      body: "كنت فضلت أضحك معاكِ وبتمنى اللحظة دي تتثبت عشان تفضل ذكرى حلوة نرجعلها دايمًا."
    },
    {
      prompt: "لو كنت جنبك آخر اليوم…",
      body: "كنت قلتلك تاني بصوت هادي قد إيه أنا محظوظ بوجودك في حياتي يا يُنوشتي."
    }
  ],

  tenThings: [
    "الصدق والبساطة في كلامنا من أول يوم.",
    "الاهتمام بالتفاصيل الصغيرة اللي بتفرّح القلب.",
    "الضحكة العفوية اللي بتطلع من غير ترتيب.",
    "الاحترام المتبادل وقت الاختلاف قبل وقت الرضا.",
    "إحساس الأمان والراحة وإحنا بنتكلم.",
    "تشجيعنا لبعض في أي خطوة أو حلم جديد.",
    "تقديرنا للذكريات الحلوة مهما كانت بسيطة.",
    "الود اللي بيبان في السؤال والاطمئنان اليومي.",
    "إننا بنعرف نفهم بعض من أقل كلام.",
    "النية الصافية إن الجاي بينا يكون دايمًا أحسن."
  ],

  wheelSlices: [
    { label: "حب", categoryId: "fromAhmed", color: "#5E1633" },
    { label: "اشتياق", categoryId: "longing", color: "#892247" },
    { label: "صباح", categoryId: "morning", color: "#4A1028" },
    { label: "تشجيع", categoryId: "support", color: "#A52A52" },
    { label: "ذكريات", categoryId: "memoriesMsg", color: "#681939" },
    { label: "أول بحبك", categoryId: "firstLove", color: "#91254B" },
    { label: "قصيرة", categoryId: "shortMsg", color: "#52132D" },
    { label: "مؤثرة", categoryId: "longMsg", color: "#7B1E42" }
  ]
};

(function initAhmedYomnaApp() {
  "use strict";

  const STORAGE_KEYS = {
    theme: "ay_theme_v3",
    favorites: "ay_favorites_v3",
    likes: "ay_likes_v3",
    occasions: "ay_occasions_v3",
    wishes: "ay_wishes_v3",
    guestbook: "ay_guestbook_v3",
    introSeen: "ay_intro_seen_v3"
  };

  const ARABIC_MONTHS = [
    "يناير",
    "فبراير",
    "مارس",
    "أبريل",
    "مايو",
    "يونيو",
    "يوليو",
    "أغسطس",
    "سبتمبر",
    "أكتوبر",
    "نوفمبر",
    "ديسمبر"
  ];

  const MAX_ANIMATED_HEARTS = 25;
  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let activeModalTrapCleanup = null;
  let lastFocusedBeforeModal = null;
  let activeMessageCategory = "all";
  let currentMessage = siteData.messages[0];
  let lastMessageId = null;
  let messageTypingTimer = null;
  let secretTypingTimer = null;
  let introTypingTimer = null;
  let currentGalleryFilter = "all";
  let currentLightboxIndex = 0;
  let lastRandomSurpriseIndex = -1;
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let wheelRotation = 0;
  let isWheelSpinning = false;
  let counterIntervalId = null;

  // Safe Storage Helpers
  function safeStorageGet(storage, key, fallback) {
    try {
      const raw = storage.getItem(key);
      return raw === null ? fallback : raw;
    } catch (_err) {
      return fallback;
    }
  }

  function safeStorageSet(storage, key, value) {
    try {
      storage.setItem(key, value);
    } catch (_err) {
      // Ignore storage quota or private mode failures
    }
  }

  function safeJsonParse(raw, fallback) {
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function pad2(num) {
    return String(Math.max(0, Math.floor(num))).padStart(2, "0");
  }

  function formatArabicDateFromString(dateInput) {
    const parsed = new Date(dateInput);
    if (Number.isNaN(parsed.getTime())) {
      return "";
    }
    const day = parsed.getDate();
    const month = ARABIC_MONTHS[parsed.getMonth()];
    const year = parsed.getFullYear();
    return `${day} ${month} ${year}`;
  }

  function showToast(message) {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = "toast-item";
    toast.textContent = message;
    container.appendChild(toast);

    window.setTimeout(() => {
      if (toast.parentNode === container) {
        container.removeChild(toast);
      }
    }, 3200);
  }

  function getFocusableElements(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hasAttribute("hidden") && el.offsetParent !== null);
  }

  function trapFocus(modalElement, onClose) {
    if (activeModalTrapCleanup) {
      activeModalTrapCleanup();
    }
    lastFocusedBeforeModal = document.activeElement;
    document.body.classList.add("modal-open");

    const focusables = getFocusableElements(modalElement);
    if (focusables.length > 0) {
      focusables[0].focus();
    }

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab") {
        const currentFocusables = getFocusableElements(modalElement);
        if (currentFocusables.length === 0) return;
        const first = currentFocusables[0];
        const last = currentFocusables[currentFocusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    activeModalTrapCleanup = function cleanup() {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("modal-open");
      if (
        lastFocusedBeforeModal &&
        typeof lastFocusedBeforeModal.focus === "function"
      ) {
        lastFocusedBeforeModal.focus();
      }
      activeModalTrapCleanup = null;
    };
  }

  // 1. Loading Screen (<= 1s max, non-blocking)
  function initLoadingScreen() {
    const loader = document.getElementById("loadingScreen");
    if (!loader) return;

    let hiddenDone = false;
    function hideLoader() {
      if (hiddenDone) return;
      hiddenDone = true;
      loader.classList.add("is-hidden");
    }

    window.setTimeout(hideLoader, 450);
    window.setTimeout(hideLoader, 950);
  }

  // 2. Theme Toggle (Dark Romance / Romantic Light)
  function applyTheme(theme) {
    const html = document.documentElement;
    const btn = document.getElementById("themeToggleBtn");
    const label = document.getElementById("themeToggleLabel");
    const metaTheme = document.getElementById("metaThemeColor");

    if (theme === "light") {
      html.setAttribute("data-theme", "light");
      if (btn) btn.setAttribute("aria-pressed", "true");
      if (label) label.textContent = "الوضع الداكن";
      if (metaTheme) metaTheme.setAttribute("content", "#FCF7F5");
    } else {
      html.removeAttribute("data-theme");
      if (btn) btn.setAttribute("aria-pressed", "false");
      if (label) label.textContent = "الوضع الفاتح";
      if (metaTheme) metaTheme.setAttribute("content", "#10090D");
    }
  }

  function initTheme() {
    const saved = safeStorageGet(window.localStorage, STORAGE_KEYS.theme, "dark");
    applyTheme(saved === "light" ? "light" : "dark");

    const toggleBtn = document.getElementById("themeToggleBtn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const isLight = document.documentElement.getAttribute("data-theme") === "light";
        const next = isLight ? "dark" : "light";
        applyTheme(next);
        safeStorageSet(window.localStorage, STORAGE_KEYS.theme, next);
        showToast(next === "light" ? "تم تفعيل الوضع الفاتح الرومانسي" : "تم تفعيل الوضع الداكن الفاخر");
      });
    }
  }

  // 3. Cinematic Intro Overlay
  function populateIntroAtmosphere() {
    const starsWrap = document.getElementById("introStars");
    const heartsWrap = document.getElementById("introHearts");
    if (starsWrap && starsWrap.childElementCount === 0) {
      for (let i = 0; i < 20; i += 1) {
        const star = document.createElement("span");
        star.className = "intro-star";
        star.style.top = `${(i * 17 + 7) % 94}%`;
        star.style.left = `${(i * 23 + 11) % 94}%`;
        star.style.setProperty("--dur", `${2.2 + (i % 4) * 0.7}s`);
        starsWrap.appendChild(star);
      }
    }
    if (heartsWrap && heartsWrap.childElementCount === 0) {
      for (let i = 0; i < 8; i += 1) {
        const heart = document.createElement("span");
        heart.className = "intro-floating-heart";
        heart.textContent = "♥";
        heart.style.color = i % 2 === 0 ? "#D7B477" : "#E58AA9";
        heart.style.top = `${10 + ((i * 13) % 75)}%`;
        heart.style.left = `${8 + ((i * 19) % 84)}%`;
        heart.style.setProperty("--size", `${13 + (i % 3) * 4}px`);
        heart.style.setProperty("--dur", `${5 + (i % 3) * 1.4}s`);
        heartsWrap.appendChild(heart);
      }
    }
  }

  function typeIntroNames() {
    const el = document.getElementById("introTypedNames");
    if (!el) return;
    const fullText = `${siteData.names.first} & ${siteData.names.second}`;
    if (introTypingTimer) {
      window.clearInterval(introTypingTimer);
      introTypingTimer = null;
    }
    if (prefersReducedMotion) {
      el.textContent = fullText;
      return;
    }
    el.textContent = "";
    let idx = 0;
    introTypingTimer = window.setInterval(() => {
      idx += 1;
      el.textContent = fullText.slice(0, idx);
      if (idx >= fullText.length) {
        window.clearInterval(introTypingTimer);
        introTypingTimer = null;
      }
    }, 95);
  }

  function openIntroOverlay() {
    const overlay = document.getElementById("introOverlay");
    const envelopeBtn = document.getElementById("introEnvelopeBtn");
    const welcomeCard = document.getElementById("introWelcomeCard");
    if (!overlay) return;

    populateIntroAtmosphere();
    if (envelopeBtn) envelopeBtn.setAttribute("aria-expanded", "false");
    if (welcomeCard) welcomeCard.hidden = true;
    overlay.hidden = false;
    typeIntroNames();
    trapFocus(overlay, closeIntroOverlay);
  }

  function closeIntroOverlay() {
    const overlay = document.getElementById("introOverlay");
    if (!overlay || overlay.hidden) return;
    if (introTypingTimer) {
      window.clearInterval(introTypingTimer);
      introTypingTimer = null;
    }
    overlay.hidden = true;
    safeStorageSet(window.sessionStorage, STORAGE_KEYS.introSeen, "1");
    if (activeModalTrapCleanup) {
      activeModalTrapCleanup();
    }
  }

  function initIntro() {
    const envelopeBtn = document.getElementById("introEnvelopeBtn");
    const welcomeCard = document.getElementById("introWelcomeCard");
    const enterBtn = document.getElementById("enterStoryBtn");
    const skipBtn = document.getElementById("skipIntroBtn");
    const replayBtn = document.getElementById("replayIntroBtn");

    if (envelopeBtn && welcomeCard) {
      envelopeBtn.addEventListener("click", () => {
        const isOpen = envelopeBtn.getAttribute("aria-expanded") === "true";
        envelopeBtn.setAttribute("aria-expanded", String(!isOpen));
        welcomeCard.hidden = isOpen;
        if (!isOpen && enterBtn) {
          window.setTimeout(() => enterBtn.focus(), 80);
        }
      });
    }

    if (enterBtn) {
      enterBtn.addEventListener("click", closeIntroOverlay);
    }

    if (skipBtn) {
      skipBtn.addEventListener("click", closeIntroOverlay);
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", openIntroOverlay);
    }

    const seen = safeStorageGet(window.sessionStorage, STORAGE_KEYS.introSeen, "");
    if (!seen) {
      openIntroOverlay();
    }
  }

  // 4. Navigation, Mobile Drawer, Scroll Progress, Active Section
  function initNavigation() {
    const toggleBtn = document.getElementById("navToggleBtn");
    const drawer = document.getElementById("mobileNavDrawer");
    const mobileLinks = document.querySelectorAll(".mobile-nav-link");
    const desktopLinks = document.querySelectorAll(".nav-link");
    const progressBar = document.getElementById("readingProgress");
    const backToTopBtn = document.getElementById("backToTopBtn");
    const footerTopBtn = document.getElementById("footerTopBtn");

    function closeMobileNav() {
      if (!toggleBtn || !drawer) return;
      toggleBtn.setAttribute("aria-expanded", "false");
      drawer.hidden = true;
    }

    if (toggleBtn && drawer) {
      toggleBtn.addEventListener("click", () => {
        const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
        toggleBtn.setAttribute("aria-expanded", String(!isExpanded));
        drawer.hidden = isExpanded;
      });

      mobileLinks.forEach((link) => {
        link.addEventListener("click", closeMobileNav);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !drawer.hidden) {
          closeMobileNav();
          toggleBtn.focus();
        }
      });
    }

    function scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    }

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", scrollToTop);
    }
    if (footerTopBtn) {
      footerTopBtn.addEventListener("click", scrollToTop);
    }

    function updateScrollUI() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;

      if (progressBar) {
        progressBar.style.width = `${pct}%`;
        progressBar.setAttribute("aria-valuenow", String(pct));
      }

      if (backToTopBtn) {
        backToTopBtn.hidden = scrollTop < 380;
      }
    }

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    const sectionIds = ["hero", "timeline", "messages", "gallery", "surprises", "memories", "guestbook"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length > 0) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const activeId = entry.target.id;
              desktopLinks.forEach((link) => {
                link.classList.toggle("is-active", link.dataset.section === activeId);
              });
              mobileLinks.forEach((link) => {
                link.classList.toggle("is-active", link.dataset.section === activeId);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -50% 0px" }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }
  }

  // 5. Story Counter & Digital Clock & Dynamic Anniversary Math
  function getNextAnnualOccurrence(monthZeroBased, day, now) {
    const currentYear = now.getFullYear();

    function buildSafeDate(year, month, targetDay) {
      if (month === 1 && targetDay === 29) {
        const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
        return new Date(year, month, isLeap ? 29 : 28, 0, 0, 0, 0);
      }
      return new Date(year, month, targetDay, 0, 0, 0, 0);
    }

    let candidate = buildSafeDate(currentYear, monthZeroBased, day);
    if (candidate.getTime() <= now.getTime()) {
      candidate = buildSafeDate(currentYear + 1, monthZeroBased, day);
    }
    return candidate;
  }

  function splitTimeDifference(ms) {
    const clamped = Math.max(0, ms);
    const totalSeconds = Math.floor(clamped / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return { days, hours, minutes, seconds };
  }

  function updateAllCountdownsAndClock() {
    const now = new Date();
    const start = new Date(siteData.dates.start);

    // Hero Counter
    const daysEl = document.getElementById("counterDays");
    const hoursEl = document.getElementById("counterHours");
    const minsEl = document.getElementById("counterMinutes");
    const secsEl = document.getElementById("counterSeconds");
    const modeLabel = document.getElementById("counterModeLabel");

    if (!Number.isNaN(start.getTime()) && daysEl && hoursEl && minsEl && secsEl) {
      const isFuture = start.getTime() > now.getTime();
      const diffMs = isFuture ? start.getTime() - now.getTime() : now.getTime() - start.getTime();
      const parts = splitTimeDifference(diffMs);

      daysEl.textContent = String(parts.days);
      hoursEl.textContent = pad2(parts.hours);
      minsEl.textContent = pad2(parts.minutes);
      secsEl.textContent = pad2(parts.seconds);
      if (modeLabel) {
        modeLabel.textContent = isFuture ? "الوقت المتبقي حتى البداية" : "منذ بداية الحكاية";
      }
    }

    // Small Digital Clock
    const clockEl = document.getElementById("digitalClock");
    if (clockEl) {
      clockEl.textContent = `${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`;
    }

    // Automatic Annual Anniversary (derived dynamically from start month & day, never hardcoded 2027)
    const annivDaysEl = document.getElementById("annivDays");
    const annivHoursEl = document.getElementById("annivHours");
    const annivMinsEl = document.getElementById("annivMinutes");
    const annivTargetDateEl = document.getElementById("anniversaryTargetDate");

    if (!Number.isNaN(start.getTime()) && annivDaysEl && annivHoursEl && annivMinsEl) {
      const nextAnniv = getNextAnnualOccurrence(start.getMonth(), start.getDate(), now);
      const annivParts = splitTimeDifference(nextAnniv.getTime() - now.getTime());
      annivDaysEl.textContent = String(annivParts.days);
      annivHoursEl.textContent = pad2(annivParts.hours);
      annivMinsEl.textContent = pad2(annivParts.minutes);
      if (annivTargetDateEl) {
        annivTargetDateEl.textContent = formatArabicDateFromString(nextAnniv);
      }
    }
  }

  function initCountersAndStaticLabels() {
    const formattedStart = formatArabicDateFromString(siteData.dates.start);
    const heroStartEl = document.getElementById("heroStartDateLabel");
    const counterFormattedEl = document.getElementById("counterFormattedDate");
    const footerDateEl = document.getElementById("footerCreationDate");
    const footerVersionEl = document.getElementById("footerVersion");

    if (heroStartEl) heroStartEl.textContent = formattedStart;
    if (counterFormattedEl) counterFormattedEl.textContent = formattedStart;
    if (footerDateEl) footerDateEl.textContent = formatArabicDateFromString(siteData.creationDate);
    if (footerVersionEl) footerVersionEl.textContent = siteData.version;

    function startTicker() {
      updateAllCountdownsAndClock();
      if (counterIntervalId !== null) {
        window.clearInterval(counterIntervalId);
      }
      counterIntervalId = window.setInterval(updateAllCountdownsAndClock, 1000);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        if (counterIntervalId !== null) {
          window.clearInterval(counterIntervalId);
          counterIntervalId = null;
        }
      } else {
        startTicker();
      }
    });

    startTicker();
  }

  // 6. Timeline Section
  function getTimelineIconSvg(type) {
    switch (type) {
      case "mail":
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 6h16v12H4z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
      case "calendar":
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M16 3v4M8 3v4M3 10h18" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
      case "heart":
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 20s-7-4.5-9-8.3C1.4 8.8 2.9 5 6.5 4.2c2.1-.5 4.2.4 5.5 2 1.3-1.6 3.4-2.5 5.5-2 3.6.8 5.1 4.6 3.5 7.5C19 15.5 12 20 12 20z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
      case "compass":
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M15.5 8.5l-2.3 5-5 2.3 2.3-5z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
      default:
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3l2.4 5.2L20 9l-4 3.9.9 5.6L12 15.8l-4.9 2.7.9-5.6L4 9l5.6-.8z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
    }
  }

  function renderTimeline() {
    const list = document.getElementById("timelineList");
    if (!list) return;
    list.textContent = "";

    siteData.timeline.forEach((item) => {
      const li = document.createElement("li");
      li.className = "timeline-item reveal-on-scroll";

      const iconWrap = document.createElement("div");
      iconWrap.className = "timeline-icon";
      iconWrap.innerHTML = getTimelineIconSvg(item.icon);

      const card = document.createElement("div");
      card.className = "timeline-card";

      if (item.date !== null && item.date !== undefined) {
        const dateEl = document.createElement("p");
        dateEl.className = "timeline-date";
        dateEl.textContent = formatArabicDateFromString(item.date);
        card.appendChild(dateEl);
      }

      const titleEl = document.createElement("h3");
      titleEl.className = "timeline-title";
      titleEl.textContent = item.title;
      card.appendChild(titleEl);

      const descEl = document.createElement("p");
      descEl.className = "timeline-desc";
      descEl.textContent = item.description;
      card.appendChild(descEl);

      li.appendChild(iconWrap);
      li.appendChild(card);
      list.appendChild(li);
    });
  }

  // 7. Messages Engine (63 Egyptian Arabic messages + Typewriter + Copy + Favorites)
  function getCategoryLabel(catId) {
    const found = siteData.messageCategories.find((c) => c.id === catId);
    return found ? found.label : "رسالة";
  }

  function getFavorites() {
    const raw = safeStorageGet(window.localStorage, STORAGE_KEYS.favorites, "[]");
    const parsed = safeJsonParse(raw, []);
    return Array.isArray(parsed) ? parsed : [];
  }

  function saveFavorites(list) {
    safeStorageSet(window.localStorage, STORAGE_KEYS.favorites, JSON.stringify(list));
  }

  function updateFavoriteButtonState() {
    const btn = document.getElementById("toggleFavoriteBtn");
    if (!btn || !currentMessage) return;
    const favs = getFavorites();
    const isFav = favs.includes(currentMessage.id);
    btn.setAttribute("aria-pressed", String(isFav));
    btn.textContent = isFav ? "في المفضلة" : "إضافة للمفضلة";
  }

  function renderFavoritesList() {
    const listEl = document.getElementById("favoritesList");
    const countEl = document.getElementById("favoritesCount");
    if (!listEl || !countEl) return;

    const favIds = getFavorites();
    const favMessages = favIds
      .map((id) => siteData.messages.find((m) => m.id === id))
      .filter(Boolean);

    countEl.textContent = String(favMessages.length);
    listEl.textContent = "";

    if (favMessages.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-state-note";
      empty.textContent = "لسه ما ضفتيش رسائل في المفضلة. اضغطي على «إضافة للمفضلة» عند أي رسالة تعجبك.";
      listEl.appendChild(empty);
      return;
    }

    favMessages.forEach((msg) => {
      const card = document.createElement("article");
      card.className = "favorite-item";

      const top = document.createElement("div");
      const cat = document.createElement("p");
      cat.className = "favorite-item-cat";
      cat.textContent = getCategoryLabel(msg.category);

      const text = document.createElement("p");
      text.className = "favorite-item-text";
      text.textContent = msg.text;

      top.appendChild(cat);
      top.appendChild(text);

      const actions = document.createElement("div");
      actions.className = "favorite-item-actions";

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "mini-action-btn";
      copyBtn.textContent = "نسخ";
      copyBtn.addEventListener("click", () => copyTextToClipboard(msg.text));

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "mini-action-btn";
      removeBtn.textContent = "حذف";
      removeBtn.addEventListener("click", () => {
        const updated = getFavorites().filter((id) => id !== msg.id);
        saveFavorites(updated);
        renderFavoritesList();
        updateFavoriteButtonState();
        showToast("تمت إزالة الرسالة من المفضلة");
      });

      actions.appendChild(copyBtn);
      actions.appendChild(removeBtn);
      card.appendChild(top);
      card.appendChild(actions);
      listEl.appendChild(card);
    });
  }

  function finishMessageTyping() {
    const displayEl = document.getElementById("messageDisplayText");
    if (messageTypingTimer) {
      window.clearInterval(messageTypingTimer);
      messageTypingTimer = null;
    }
    if (displayEl && currentMessage) {
      displayEl.classList.remove("is-typing");
      displayEl.textContent = currentMessage.text;
    }
  }

  function triggerMessageCardGlow() {
    const card = document.getElementById("letterPaperCard");
    if (!card || prefersReducedMotion) return;
    card.classList.remove("is-glowing");
    void card.offsetWidth;
    card.classList.add("is-glowing");
    window.setTimeout(() => {
      card.classList.remove("is-glowing");
    }, 950);
  }

  function displayMessage(msg, instant) {
    if (!msg) return;
    currentMessage = msg;
    lastMessageId = msg.id;

    const catEl = document.getElementById("msgCategoryLabel");
    const idxEl = document.getElementById("msgIndexLabel");
    const displayEl = document.getElementById("messageDisplayText");

    if (catEl) catEl.textContent = getCategoryLabel(msg.category);
    const pool = getFilteredMessages();
    const pos = Math.max(0, pool.findIndex((m) => m.id === msg.id)) + 1;
    if (idxEl) idxEl.textContent = `${pos} / ${pool.length}`;

    updateFavoriteButtonState();
    if (!instant) {
      triggerMessageCardGlow();
    }

    if (!displayEl) return;
    if (messageTypingTimer) {
      window.clearInterval(messageTypingTimer);
      messageTypingTimer = null;
    }

    if (instant || prefersReducedMotion) {
      displayEl.classList.remove("is-typing");
      displayEl.textContent = msg.text;
      return;
    }

    displayEl.textContent = "";
    displayEl.classList.add("is-typing");
    let charIdx = 0;
    messageTypingTimer = window.setInterval(() => {
      charIdx += 1;
      displayEl.textContent = msg.text.slice(0, charIdx);
      if (charIdx >= msg.text.length) {
        finishMessageTyping();
      }
    }, 26);
  }

  function getFilteredMessages() {
    if (activeMessageCategory === "all") {
      return siteData.messages;
    }
    return siteData.messages.filter((m) => m.category === activeMessageCategory);
  }

  function pickRandomMessage(categoryId) {
    if (categoryId) {
      activeMessageCategory = categoryId;
      syncMessageCategoryTabs();
    }
    const pool = getFilteredMessages();
    if (pool.length === 0) return null;
    if (pool.length === 1) return pool[0];

    const candidates = pool.filter((m) => m.id !== lastMessageId);
    const pickPool = candidates.length > 0 ? candidates : pool;
    const chosen = pickPool[Math.floor(Math.random() * pickPool.length)];
    return chosen;
  }

  function syncMessageCategoryTabs() {
    const tabs = document.querySelectorAll("#messageCategoryTabs .filter-tab");
    tabs.forEach((tab) => {
      const isSelected = tab.dataset.category === activeMessageCategory;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast("تم نسخ الرسالة بنجاح"))
        .catch(() => fallbackCopyText(text));
    } else {
      fallbackCopyText(text);
    }
  }

  function fallbackCopyText(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      showToast("تم نسخ الرسالة بنجاح");
    } catch (_err) {
      showToast("تعذر النسخ تلقائيًا، يمكنك تحديد النص ونسخه يدويًا");
    }
    document.body.removeChild(area);
  }

  function initMessagesSection() {
    const tabsWrap = document.getElementById("messageCategoryTabs");
    const newBtn = document.getElementById("newMessageBtn");
    const skipBtn = document.getElementById("skipMsgTypingBtn");
    const copyBtn = document.getElementById("copyMessageBtn");
    const favBtn = document.getElementById("toggleFavoriteBtn");

    if (tabsWrap) {
      tabsWrap.textContent = "";
      siteData.messageCategories.forEach((cat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.role = "tab";
        btn.className = `filter-tab${cat.id === activeMessageCategory ? " is-active" : ""}`;
        btn.dataset.category = cat.id;
        btn.setAttribute("aria-selected", String(cat.id === activeMessageCategory));
        btn.textContent = cat.label;
        btn.addEventListener("click", () => {
          activeMessageCategory = cat.id;
          syncMessageCategoryTabs();
          displayMessage(pickRandomMessage(cat.id), false);
        });
        tabsWrap.appendChild(btn);
      });
    }

    if (newBtn) {
      newBtn.addEventListener("click", () => {
        displayMessage(pickRandomMessage(), false);
      });
    }

    if (skipBtn) {
      skipBtn.addEventListener("click", finishMessageTyping);
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (currentMessage) {
          copyTextToClipboard(currentMessage.text);
        }
      });
    }

    if (favBtn) {
      favBtn.addEventListener("click", () => {
        if (!currentMessage) return;
        const favs = getFavorites();
        const exists = favs.includes(currentMessage.id);
        const updated = exists
          ? favs.filter((id) => id !== currentMessage.id)
          : [currentMessage.id, ...favs];
        saveFavorites(updated);
        updateFavoriteButtonState();
        renderFavoritesList();
        showToast(exists ? "تمت إزالة الرسالة من المفضلة" : "تم حفظ الرسالة في المفضلة");
      });
    }

    displayMessage(siteData.messages[0], true);
    renderFavoritesList();
  }

  // 8. Polaroid Gallery & Accessible Lightbox
  function getGalleryCategoryLabel(catId) {
    const found = siteData.galleryCategories.find((c) => c.id === catId);
    return found ? found.label : "";
  }

  function createGalleryPlaceholderNode(item, numberText) {
    const wrap = document.createElement("div");
    wrap.className = "polaroid-placeholder";

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 120 90");
    svg.setAttribute("width", "120");
    svg.setAttribute("height", "90");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", "polaroid-placeholder-svg");

    const path = document.createElementNS(svgNS, "path");
    if (item.motif === "rose") {
      path.setAttribute(
        "d",
        "M60 22c-9 0-16 6.5-16 14.5 0 7.2 5.4 13.3 13 14.3V68h6V50.8c7.6-1 13-7.1 13-14.3C76 28.5 69 22 60 22zm0 8c4.4 0 8 3 8 6.8s-3.6 6.8-8 6.8-8-3-8-6.8S55.6 30 60 30z"
      );
      path.setAttribute("fill", "#E58AA9");
      path.setAttribute("stroke", "#D7B477");
      path.setAttribute("stroke-width", "1.6");
    } else {
      path.setAttribute(
        "d",
        "M60 66S34 49 34 32.5C34 24.4 40.5 19 47.8 19c4.5 0 8.5 2.4 10.6 6 2.1-3.6 6.1-6 10.6-6 7.3 0 13.8 5.4 13.8 13.5C82.8 49 60 66 60 66z"
      );
      path.setAttribute("fill", "#A52A52");
      path.setAttribute("stroke", "#D7B477");
      path.setAttribute("stroke-width", "1.8");
    }
    svg.appendChild(path);

    const numBadge = document.createElement("span");
    numBadge.className = "polaroid-num";
    numBadge.textContent = `#${numberText}`;

    wrap.appendChild(svg);
    wrap.appendChild(numBadge);
    return wrap;
  }

  function getFilteredGalleryItems() {
    if (currentGalleryFilter === "all") {
      return siteData.gallery.map((item, idx) => ({ ...item, originalNumber: pad2(idx + 1) }));
    }
    return siteData.gallery
      .map((item, idx) => ({ ...item, originalNumber: pad2(idx + 1) }))
      .filter((item) => item.category === currentGalleryFilter);
  }

  function renderGallery() {
    const grid = document.getElementById("galleryGrid");
    if (!grid) return;
    grid.textContent = "";

    const items = getFilteredGalleryItems();
    items.forEach((item, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "polaroid-card";
      btn.setAttribute("aria-label", `عرض صورة: ${item.caption}`);

      const media = document.createElement("div");
      media.className = "polaroid-media";

      if (item.src && item.src.trim() !== "") {
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.caption;
        img.addEventListener("error", () => {
          media.textContent = "";
          media.appendChild(createGalleryPlaceholderNode(item, item.originalNumber));
        });
        media.appendChild(img);
      } else {
        media.appendChild(createGalleryPlaceholderNode(item, item.originalNumber));
      }

      const caption = document.createElement("p");
      caption.className = "polaroid-caption";
      caption.textContent = item.caption;

      const cat = document.createElement("p");
      cat.className = "polaroid-category";
      cat.textContent = getGalleryCategoryLabel(item.category);

      btn.appendChild(media);
      btn.appendChild(caption);
      btn.appendChild(cat);

      btn.addEventListener("click", () => openLightbox(index));
      grid.appendChild(btn);
    });
  }

  function renderLightboxItem() {
    const items = getFilteredGalleryItems();
    if (items.length === 0) return;

    currentLightboxIndex = (currentLightboxIndex + items.length) % items.length;
    const item = items[currentLightboxIndex];

    const visual = document.getElementById("lightboxVisual");
    const caption = document.getElementById("lightboxCaption");
    const meta = document.getElementById("lightboxMeta");
    if (!visual || !caption || !meta) return;

    visual.textContent = "";
    if (item.src && item.src.trim() !== "") {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.caption;
      img.addEventListener("error", () => {
        visual.textContent = "";
        visual.appendChild(createGalleryPlaceholderNode(item, item.originalNumber));
      });
      visual.appendChild(img);
    } else {
      visual.appendChild(createGalleryPlaceholderNode(item, item.originalNumber));
    }

    caption.textContent = item.caption;
    meta.textContent = `${getGalleryCategoryLabel(item.category)} · ${currentLightboxIndex + 1} / ${items.length}`;
  }

  function openLightbox(index) {
    const modal = document.getElementById("lightboxModal");
    if (!modal) return;
    currentLightboxIndex = index;
    renderLightboxItem();
    modal.hidden = false;
    trapFocus(modal, closeLightbox);
  }

  function closeLightbox() {
    const modal = document.getElementById("lightboxModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (activeModalTrapCleanup) {
      activeModalTrapCleanup();
    }
  }

  function initGallery() {
    const filtersWrap = document.getElementById("galleryFilters");
    const closeBtn = document.getElementById("lightboxClose");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");
    const modal = document.getElementById("lightboxModal");

    if (filtersWrap) {
      filtersWrap.textContent = "";
      siteData.galleryCategories.forEach((cat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `filter-tab${cat.id === currentGalleryFilter ? " is-active" : ""}`;
        btn.textContent = cat.label;
        btn.addEventListener("click", () => {
          currentGalleryFilter = cat.id;
          filtersWrap.querySelectorAll(".filter-tab").forEach((el) => el.classList.remove("is-active"));
          btn.classList.add("is-active");
          renderGallery();
        });
        filtersWrap.appendChild(btn);
      });
    }

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        currentLightboxIndex -= 1;
        renderLightboxItem();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        currentLightboxIndex += 1;
        renderLightboxItem();
      });
    }
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (!modal || modal.hidden) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        currentLightboxIndex += 1;
        renderLightboxItem();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        currentLightboxIndex -= 1;
        renderLightboxItem();
      }
    });

    renderGallery();
  }

  // 9. Surprises Section & Shared Surprise/Memory Modal
  function openSurpriseModal(kicker, title, body) {
    const modal = document.getElementById("surpriseModal");
    const kickerEl = document.getElementById("surpriseModalKicker");
    const titleEl = document.getElementById("surpriseModalTitle");
    const bodyEl = document.getElementById("surpriseModalBody");
    if (!modal || !kickerEl || !titleEl || !bodyEl) return;

    kickerEl.textContent = kicker;
    titleEl.textContent = title;
    bodyEl.textContent = body;
    modal.hidden = false;
    trapFocus(modal, closeSurpriseModal);
  }

  function closeSurpriseModal() {
    const modal = document.getElementById("surpriseModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (activeModalTrapCleanup) {
      activeModalTrapCleanup();
    }
  }

  function initSurprisesAndRandomMemory() {
    const grid = document.getElementById("surprisesGrid");
    const modal = document.getElementById("surpriseModal");
    const closeBtn = document.getElementById("surpriseModalClose");
    const randomMemBtn = document.getElementById("randomMemoryBtn");

    if (closeBtn) closeBtn.addEventListener("click", closeSurpriseModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeSurpriseModal();
      });
    }

    if (grid) {
      grid.textContent = "";
      siteData.surprises.forEach((item, index) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "surprise-card";

        const iconWrap = document.createElement("span");
        iconWrap.className = "surprise-icon-wrap";
        iconWrap.innerHTML =
          '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 20s-7-4.5-9-8.3C1.4 8.8 2.9 5 6.5 4.2c2.1-.5 4.2.4 5.5 2 1.3-1.6 3.4-2.5 5.5-2 3.6.8 5.1 4.6 3.5 7.5C19 15.5 12 20 12 20z" fill="currentColor"/></svg>';

        const title = document.createElement("h3");
        title.className = "surprise-card-title";
        title.textContent = item.title;

        const hint = document.createElement("p");
        hint.className = "surprise-card-hint";
        hint.textContent = `${pad2(index + 1)} · ${item.hint}`;

        card.appendChild(iconWrap);
        card.appendChild(title);
        card.appendChild(hint);

        card.addEventListener("click", () => {
          spawnHeartBurst(card, 6);
          if (item.isRandom && Array.isArray(item.pool)) {
            let pickIdx = Math.floor(Math.random() * item.pool.length);
            if (item.pool.length > 1 && pickIdx === lastRandomSurpriseIndex) {
              pickIdx = (pickIdx + 1) % item.pool.length;
            }
            lastRandomSurpriseIndex = pickIdx;
            openSurpriseModal(item.kicker, item.title, item.pool[pickIdx]);
          } else {
            openSurpriseModal(item.kicker, item.title, item.body);
          }
        });

        grid.appendChild(card);
      });
    }

    if (randomMemBtn) {
      const memoryPool = [
        {
          kicker: "ذكرى عشوائية",
          title: "أول رسالة",
          body: siteData.memories.firstMessage
        },
        {
          kicker: "ذكرى عشوائية",
          title: "أول خروجة",
          body: siteData.memories.firstOuting
        },
        {
          kicker: "ذكرى عشوائية",
          title: "الذكرى المفضلة",
          body: siteData.memories.favorite
        },
        {
          kicker: "ذكرى عشوائية",
          title: "بداية الحكاية",
          body: `يوم ${formatArabicDateFromString(siteData.dates.start)} اتكتبت أول صفحة في حكاية ${siteData.names.first} و${siteData.names.second}.`
        }
      ];

      randomMemBtn.addEventListener("click", () => {
        spawnHeartBurst(randomMemBtn, 5);
        const chosen = memoryPool[Math.floor(Math.random() * memoryPool.length)];
        openSurpriseModal(chosen.kicker, chosen.title, chosen.body);
      });
    }
  }

  // 10. Quiz Game («فاكرة ولا لأ؟»)
  function renderQuizQuestion() {
    const body = document.getElementById("quizBody");
    const result = document.getElementById("quizResult");
    const progress = document.getElementById("quizProgressText");
    const qText = document.getElementById("quizQuestionText");
    const optionsWrap = document.getElementById("quizOptions");
    const feedback = document.getElementById("quizFeedback");
    const nextBtn = document.getElementById("quizNextBtn");

    if (!body || !result || !progress || !qText || !optionsWrap || !feedback || !nextBtn) return;

    if (quizIndex >= siteData.quizQuestions.length) {
      body.hidden = true;
      result.hidden = false;
      progress.textContent = "النتيجة";
      const scoreEl = document.getElementById("quizScoreText");
      const summaryEl = document.getElementById("quizSummaryText");
      if (scoreEl) {
        scoreEl.textContent = `${quizScore} من ${siteData.quizQuestions.length}`;
      }
      if (summaryEl) {
        summaryEl.textContent =
          quizScore === siteData.quizQuestions.length
            ? "علامة كاملة! فاكرة كل تفصيلة في حكايتنا يا يُنوشتي."
            : quizScore >= 3
              ? "جميل جدًا! ذاكرتك مع حكايتنا حاضرة ودافية."
              : "نلعب تاني ونفتكر تفاصيل بدايتنا سوا!";
      }
      return;
    }

    body.hidden = false;
    result.hidden = true;
    quizAnswered = false;
    feedback.hidden = true;
    feedback.textContent = "";
    nextBtn.hidden = true;

    const currentQ = siteData.quizQuestions[quizIndex];
    progress.textContent = `${quizIndex + 1} / ${siteData.quizQuestions.length}`;
    qText.textContent = currentQ.question;
    optionsWrap.textContent = "";

    currentQ.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const allBtns = optionsWrap.querySelectorAll(".quiz-option-btn");
        allBtns.forEach((b, bIdx) => {
          b.disabled = true;
          if (bIdx === currentQ.correctIndex) {
            b.classList.add("is-correct");
          } else if (bIdx === idx) {
            b.classList.add("is-wrong");
          }
        });

        if (idx === currentQ.correctIndex) {
          quizScore += 1;
        }
        feedback.textContent = currentQ.explanation;
        feedback.hidden = false;
        nextBtn.textContent =
          quizIndex === siteData.quizQuestions.length - 1 ? "عرض النتيجة" : "السؤال التالي";
        nextBtn.hidden = false;
      });
      optionsWrap.appendChild(btn);
    });
  }

  function initQuiz() {
    const nextBtn = document.getElementById("quizNextBtn");
    const restartBtn = document.getElementById("quizRestartBtn");

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        quizIndex += 1;
        renderQuizQuestion();
      });
    }

    if (restartBtn) {
      restartBtn.addEventListener("click", () => {
        quizIndex = 0;
        quizScore = 0;
        renderQuizQuestion();
      });
    }

    renderQuizQuestion();
  }

  // 11. Custom Occasions Countdown
  function getSavedOccasions() {
    const raw = safeStorageGet(window.localStorage, STORAGE_KEYS.occasions, "[]");
    const parsed = safeJsonParse(raw, []);
    return Array.isArray(parsed) ? parsed : [];
  }

  function saveOccasions(list) {
    safeStorageSet(window.localStorage, STORAGE_KEYS.occasions, JSON.stringify(list));
  }

  function computeOccasionStatus(occasion) {
    const now = new Date();
    const parts = String(occasion.date || "").split("-");
    if (parts.length !== 3) {
      return { days: 0, label: "تاريخ غير صالح" };
    }
    const y = Number(parts[0]);
    const m = Number(parts[1]) - 1;
    const d = Number(parts[2]);

    let target;
    if (occasion.recurring) {
      target = getNextAnnualOccurrence(m, d, now);
    } else {
      target = new Date(y, m, d, 0, 0, 0, 0);
    }

    const diff = target.getTime() - now.getTime();
    if (diff <= 0) {
      return {
        days: 0,
        label: `مرّت بتاريخ ${formatArabicDateFromString(target)} (0 يوم متبقي)`
      };
    }

    const { days } = splitTimeDifference(diff);
    return {
      days,
      label: `باقي ${days} يوم · ${formatArabicDateFromString(target)}`
    };
  }

  function renderCustomOccasions() {
    const listEl = document.getElementById("customOccasionsList");
    if (!listEl) return;
    listEl.textContent = "";

    const items = getSavedOccasions();
    if (items.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-state-note";
      empty.textContent = "تقدري تضيفي مناسبات خاصة بيكم هنا لمتابعتها.";
      listEl.appendChild(empty);
      return;
    }

    items.forEach((occ) => {
      const card = document.createElement("div");
      card.className = "occasion-item";

      const info = document.createElement("div");
      const nameEl = document.createElement("p");
      nameEl.className = "occasion-item-name";
      nameEl.textContent = occ.name;

      const metaEl = document.createElement("p");
      metaEl.className = "occasion-item-meta";
      metaEl.textContent = computeOccasionStatus(occ).label;

      info.appendChild(nameEl);
      info.appendChild(metaEl);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "mini-action-btn";
      delBtn.textContent = "حذف";
      delBtn.setAttribute("aria-label", `حذف مناسبة ${occ.name}`);
      delBtn.addEventListener("click", () => {
        const updated = getSavedOccasions().filter((item) => item.id !== occ.id);
        saveOccasions(updated);
        renderCustomOccasions();
        showToast("تم حذف المناسبة");
      });

      card.appendChild(info);
      card.appendChild(delBtn);
      listEl.appendChild(card);
    });
  }

  function initOccasions() {
    const form = document.getElementById("occasionForm");
    const nameInput = document.getElementById("occasionNameInput");
    const dateInput = document.getElementById("occasionDateInput");
    const recurringInput = document.getElementById("occasionRecurringInput");

    if (form && nameInput && dateInput) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = nameInput.value.trim().slice(0, 50);
        const dateVal = dateInput.value.trim();

        if (!name || !dateVal) {
          showToast("اكتبي اسم المناسبة واختاري التاريخ الأول");
          return;
        }

        const parsed = new Date(`${dateVal}T00:00:00`);
        if (Number.isNaN(parsed.getTime())) {
          showToast("التاريخ المدخل غير صحيح");
          return;
        }

        const list = getSavedOccasions();
        list.unshift({
          id: `occ_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          name,
          date: dateVal,
          recurring: Boolean(recurringInput && recurringInput.checked)
        });
        saveOccasions(list);
        form.reset();
        if (recurringInput) recurringInput.checked = true;
        renderCustomOccasions();
        showToast("تمت إضافة المناسبة بنجاح");
      });
    }

    renderCustomOccasions();
  }

  // 12. Secret Letter Envelope
  function finishSecretTyping() {
    const textEl = document.getElementById("secretLetterText");
    if (secretTypingTimer) {
      window.clearInterval(secretTypingTimer);
      secretTypingTimer = null;
    }
    if (textEl) {
      textEl.textContent = siteData.secretLetter;
    }
  }

  function initSecretLetter() {
    const envelope = document.getElementById("secretEnvelope");
    const openBtn = document.getElementById("openSecretLetterBtn");
    const parchment = document.getElementById("secretLetterParchment");
    const textEl = document.getElementById("secretLetterText");
    const skipBtn = document.getElementById("skipSecretTypingBtn");
    const closeBtn = document.getElementById("closeSecretLetterBtn");

    if (!envelope || !openBtn || !parchment || !textEl) return;

    function openSecret() {
      envelope.setAttribute("data-open", "true");
      openBtn.setAttribute("aria-expanded", "true");
      parchment.hidden = false;

      if (secretTypingTimer) {
        window.clearInterval(secretTypingTimer);
        secretTypingTimer = null;
      }

      if (prefersReducedMotion) {
        textEl.textContent = siteData.secretLetter;
        return;
      }

      textEl.textContent = "";
      let i = 0;
      secretTypingTimer = window.setInterval(() => {
        i += 1;
        textEl.textContent = siteData.secretLetter.slice(0, i);
        if (i >= siteData.secretLetter.length) {
          finishSecretTyping();
        }
      }, 22);
    }

    function closeSecret() {
      if (secretTypingTimer) {
        window.clearInterval(secretTypingTimer);
        secretTypingTimer = null;
      }
      envelope.setAttribute("data-open", "false");
      openBtn.setAttribute("aria-expanded", "false");
      parchment.hidden = true;
      openBtn.focus();
    }

    openBtn.addEventListener("click", () => {
      if (parchment.hidden) {
        openSecret();
      } else {
        closeSecret();
      }
    });

    if (skipBtn) skipBtn.addEventListener("click", finishSecretTyping);
    if (closeBtn) closeBtn.addEventListener("click", closeSecret);
  }

  // 13. Wishes Section
  function getWishes() {
    const raw = safeStorageGet(window.localStorage, STORAGE_KEYS.wishes, "");
    if (!raw) {
      return siteData.defaultWishes.map((w) => ({ ...w }));
    }
    const parsed = safeJsonParse(raw, null);
    return Array.isArray(parsed) ? parsed : siteData.defaultWishes.map((w) => ({ ...w }));
  }

  function saveWishes(list) {
    safeStorageSet(window.localStorage, STORAGE_KEYS.wishes, JSON.stringify(list));
  }

  function renderWishes() {
    const grid = document.getElementById("wishesGrid");
    if (!grid) return;
    grid.textContent = "";

    const wishes = getWishes();
    if (wishes.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-state-note";
      empty.textContent = "القائمة فاضية دلوقتي، اكتبوا أول أمنية نفسكم تعيشوها سوا.";
      grid.appendChild(empty);
      return;
    }

    wishes.forEach((wish) => {
      const card = document.createElement("article");
      card.className = `wish-card${wish.done ? " is-done" : ""}`;

      const textEl = document.createElement("p");
      textEl.className = "wish-text";
      textEl.textContent = wish.text;

      const actions = document.createElement("div");
      actions.className = "wish-actions";

      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "mini-action-btn";
      toggleBtn.textContent = wish.done ? "تمت بحمد الله" : "تحديد كمحققة";
      toggleBtn.addEventListener("click", () => {
        const updated = getWishes().map((item) =>
          item.id === wish.id ? { ...item, done: !item.done } : item
        );
        saveWishes(updated);
        renderWishes();
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "mini-action-btn";
      deleteBtn.textContent = "حذف";
      deleteBtn.addEventListener("click", () => {
        const updated = getWishes().filter((item) => item.id !== wish.id);
        saveWishes(updated);
        renderWishes();
        showToast("تم حذف الأمنية");
      });

      actions.appendChild(toggleBtn);
      actions.appendChild(deleteBtn);
      card.appendChild(textEl);
      card.appendChild(actions);
      grid.appendChild(card);
    });
  }

  function initWishes() {
    const form = document.getElementById("wishForm");
    const input = document.getElementById("wishInput");

    if (form && input) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = input.value.trim().slice(0, 90);
        if (!text) {
          showToast("اكتبي الأمنية الأول قبل الإضافة");
          return;
        }
        const wishes = getWishes();
        wishes.unshift({
          id: `wish_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          text,
          done: false
        });
        saveWishes(wishes);
        input.value = "";
        renderWishes();
        showToast("تمت إضافة الأمنية لقائمتكم");
      });
    }

    renderWishes();
  }

  // 14. 3 Creative Additions (Beside You, 10 Things, Message Fortune Wheel)
  function initCreativeExtras() {
    const besideGrid = document.getElementById("besideYouGrid");
    if (besideGrid) {
      besideGrid.textContent = "";
      siteData.besideYouCards.forEach((item) => {
        const card = document.createElement("article");
        card.className = "beside-card reveal-on-scroll";

        const prompt = document.createElement("p");
        prompt.className = "beside-card-prompt";
        prompt.textContent = item.prompt;

        const body = document.createElement("p");
        body.className = "beside-card-body";
        body.textContent = item.body;

        card.appendChild(prompt);
        card.appendChild(body);
        besideGrid.appendChild(card);
      });
    }

    const tenList = document.getElementById("tenThingsList");
    if (tenList) {
      tenList.textContent = "";
      siteData.tenThings.forEach((text, idx) => {
        const li = document.createElement("li");
        li.className = "ten-thing-item reveal-on-scroll";

        const num = document.createElement("span");
        num.className = "ten-thing-num";
        num.textContent = pad2(idx + 1);

        const body = document.createElement("p");
        body.className = "ten-thing-text";
        body.textContent = text;

        li.appendChild(num);
        li.appendChild(body);
        tenList.appendChild(li);
      });
    }

    // Build SVG Fortune Wheel Slices
    const slicesGroup = document.getElementById("wheelSlices");
    const wheelEl = document.getElementById("fortuneWheel");
    const spinBtn = document.getElementById("spinWheelBtn");
    const resultCatEl = document.getElementById("wheelResultCategory");
    const resultTextEl = document.getElementById("wheelResultText");

    if (slicesGroup) {
      const svgNS = "http://www.w3.org/2000/svg";
      const total = siteData.wheelSlices.length;
      const sliceDeg = 360 / total;
      const cx = 120;
      const cy = 120;
      const r = 118;

      slicesGroup.textContent = "";
      siteData.wheelSlices.forEach((slice, i) => {
        const startAngle = ((i * sliceDeg - 90) * Math.PI) / 180;
        const endAngle = (((i + 1) * sliceDeg - 90) * Math.PI) / 180;
        const x1 = cx + r * Math.cos(startAngle);
        const y1 = cy + r * Math.sin(startAngle);
        const x2 = cx + r * Math.cos(endAngle);
        const y2 = cy + r * Math.sin(endAngle);

        const path = document.createElementNS(svgNS, "path");
        path.setAttribute(
          "d",
          `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`
        );
        path.setAttribute("fill", slice.color);
        path.setAttribute("stroke", "rgba(215, 180, 119, 0.45)");
        path.setAttribute("stroke-width", "1");
        slicesGroup.appendChild(path);

        const midAngle = (((i + 0.5) * sliceDeg - 90) * Math.PI) / 180;
        const tx = cx + 78 * Math.cos(midAngle);
        const ty = cy + 78 * Math.sin(midAngle);
        const text = document.createElementNS(svgNS, "text");
        text.setAttribute("x", tx.toFixed(1));
        text.setAttribute("y", ty.toFixed(1));
        text.setAttribute("fill", "#F7E9E4");
        text.setAttribute("font-size", "11");
        text.setAttribute("font-weight", "700");
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "middle");
        text.textContent = slice.label;
        slicesGroup.appendChild(text);
      });
    }

    if (spinBtn && wheelEl && resultCatEl && resultTextEl) {
      spinBtn.addEventListener("click", () => {
        if (isWheelSpinning) return;
        isWheelSpinning = true;
        spinBtn.disabled = true;

        const sliceCount = siteData.wheelSlices.length;
        const sliceDeg = 360 / sliceCount;
        const chosenIdx = Math.floor(Math.random() * sliceCount);
        const targetOffset = 360 - (chosenIdx + 0.5) * sliceDeg;
        const extraTurns = 360 * 4;
        const normalizedCurrent = wheelRotation % 360;
        const delta = extraTurns + ((targetOffset - normalizedCurrent + 360) % 360);
        wheelRotation += delta;

        wheelEl.style.transform = `rotate(${wheelRotation}deg)`;

        const waitMs = prefersReducedMotion ? 50 : 4250;
        window.setTimeout(() => {
          const chosenSlice = siteData.wheelSlices[chosenIdx];
          const pool = siteData.messages.filter((m) => m.category === chosenSlice.categoryId);
          const msg = pool[Math.floor(Math.random() * pool.length)] || siteData.messages[0];
          resultCatEl.textContent = `اختارت لك العجلة: ${getCategoryLabel(chosenSlice.categoryId)}`;
          resultTextEl.textContent = msg.text;
          isWheelSpinning = false;
          spinBtn.disabled = false;
        }, waitMs);
      });
    }
  }

  // 15. Guestbook (Strict DOM textContent ONLY - zero innerHTML on user input)
  function getGuestbookEntries() {
    const raw = safeStorageGet(window.localStorage, STORAGE_KEYS.guestbook, "[]");
    const parsed = safeJsonParse(raw, []);
    return Array.isArray(parsed) ? parsed : [];
  }

  function saveGuestbookEntries(entries) {
    safeStorageSet(window.localStorage, STORAGE_KEYS.guestbook, JSON.stringify(entries));
  }

  function renderGuestbook() {
    const listEl = document.getElementById("guestbookEntries");
    if (!listEl) return;
    listEl.textContent = "";

    const entries = getGuestbookEntries();
    if (entries.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-state-note";
      empty.textContent = "دفتر الزوار مستني أول كلمة تهنئة جميلة.";
      listEl.appendChild(empty);
      return;
    }

    entries.forEach((entry) => {
      const card = document.createElement("article");
      card.className = "guestbook-entry";

      const top = document.createElement("div");
      top.className = "guestbook-entry-top";

      const authorEl = document.createElement("p");
      authorEl.className = "guestbook-author";
      authorEl.textContent = entry.name;

      const dateEl = document.createElement("p");
      dateEl.className = "guestbook-date";
      dateEl.textContent = entry.dateLabel;

      top.appendChild(authorEl);
      top.appendChild(dateEl);

      const msgEl = document.createElement("p");
      msgEl.className = "guestbook-msg";
      msgEl.textContent = entry.message;

      const deleteBar = document.createElement("div");
      deleteBar.className = "guestbook-delete-bar";

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "mini-action-btn";
      deleteBtn.textContent = "حذف التهنئة";

      deleteBtn.addEventListener("click", () => {
        deleteBar.textContent = "";

        const confirmBtn = document.createElement("button");
        confirmBtn.type = "button";
        confirmBtn.className = "mini-action-btn";
        confirmBtn.textContent = "تأكيد الحذف";
        confirmBtn.addEventListener("click", () => {
          const updated = getGuestbookEntries().filter((item) => item.id !== entry.id);
          saveGuestbookEntries(updated);
          renderGuestbook();
          showToast("تم حذف التهنئة");
        });

        const cancelBtn = document.createElement("button");
        cancelBtn.type = "button";
        cancelBtn.className = "mini-action-btn";
        cancelBtn.textContent = "إلغاء";
        cancelBtn.addEventListener("click", () => {
          renderGuestbook();
        });

        deleteBar.appendChild(confirmBtn);
        deleteBar.appendChild(cancelBtn);
      });

      deleteBar.appendChild(deleteBtn);
      card.appendChild(top);
      card.appendChild(msgEl);
      card.appendChild(deleteBar);
      listEl.appendChild(card);
    });
  }

  function initGuestbook() {
    const form = document.getElementById("guestbookForm");
    const nameInput = document.getElementById("guestNameInput");
    const msgInput = document.getElementById("guestMessageInput");

    if (form && nameInput && msgInput) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = nameInput.value.trim().slice(0, 40);
        const message = msgInput.value.trim().slice(0, 280);

        if (name.length < 2) {
          showToast("من فضلك اكتب اسمك (حرفين على الأقل)");
          nameInput.focus();
          return;
        }
        if (message.length < 3) {
          showToast("من فضلك اكتب رسالة تهنئة قبل الإرسال");
          msgInput.focus();
          return;
        }

        const entries = getGuestbookEntries();
        entries.unshift({
          id: `gb_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          name,
          message,
          dateLabel: formatArabicDateFromString(new Date())
        });
        saveGuestbookEntries(entries);
        form.reset();
        renderGuestbook();
        showToast("شكرًا لك! تمت إضافة تهنئتك إلى دفتر الزوار");
      });
    }

    renderGuestbook();
  }

  // 16. Global Animated Element Budget + Burst / Click / Rain Hearts
  function getActiveAnimatedCount() {
    const atmosphereEl = document.getElementById("romanticAtmosphere");
    const rainEl = document.getElementById("heartsRainContainer");
    const transientCount = document.querySelectorAll(".heart-burst-particle, .click-heart-particle").length;
    const ambientCount = atmosphereEl ? atmosphereEl.childElementCount : 0;
    const rainCount = rainEl ? rainEl.childElementCount : 0;
    return ambientCount + rainCount + transientCount;
  }

  function spawnHeartBurst(originEl, requestedCount) {
    if (prefersReducedMotion || !originEl || document.visibilityState === "hidden") return;
    const available = Math.max(0, MAX_ANIMATED_HEARTS - getActiveAnimatedCount());
    const count = Math.min(requestedCount || 5, available);
    if (count <= 0) return;

    const rect = originEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ["#A52A52", "#E58AA9", "#D7B477", "#C83E6B"];
    const baseDirections = [
      [-32, -38],
      [32, -36],
      [-44, -10],
      [44, -12],
      [0, -50],
      [-18, -56],
      [20, -54]
    ];

    for (let i = 0; i < count; i += 1) {
      const [dx, dy] = baseDirections[i % baseDirections.length];
      const p = document.createElement("span");
      p.className = "heart-burst-particle";
      p.textContent = "♥";
      p.style.left = `${cx}px`;
      p.style.top = `${cy}px`;
      p.style.color = colors[i % colors.length];
      p.style.setProperty("--dx", `${dx}px`);
      p.style.setProperty("--dy", `${dy}px`);
      document.body.appendChild(p);
      window.setTimeout(() => {
        if (p.parentNode) p.parentNode.removeChild(p);
      }, 780);
    }
  }

  function initRomanticAtmosphere() {
    const atmosphere = document.getElementById("romanticAtmosphere");
    if (!atmosphere) return;

    document.addEventListener("visibilitychange", () => {
      document.body.classList.toggle("animations-paused", document.visibilityState === "hidden");
    });

    if (prefersReducedMotion) return;

    atmosphere.textContent = "";

    // 8 twinkling gold stars
    for (let i = 0; i < 8; i += 1) {
      const star = document.createElement("span");
      star.className = "ambient-star";
      star.style.top = `${(i * 19 + 9) % 88}%`;
      star.style.left = `${(i * 29 + 7) % 92}%`;
      star.style.setProperty("--star-size", `${2 + (i % 3)}px`);
      star.style.setProperty("--twinkle-dur", `${3.2 + (i % 4) * 0.9}s`);
      star.style.setProperty("--twinkle-delay", `${(i * 0.6).toFixed(1)}s`);
      atmosphere.appendChild(star);
    }

    // 4 slow floating pink light orbs
    for (let i = 0; i < 4; i += 1) {
      const orb = document.createElement("span");
      orb.className = "ambient-light-orb";
      orb.style.top = `${12 + i * 22}%`;
      orb.style.left = `${10 + ((i * 27) % 72)}%`;
      orb.style.setProperty("--orb-size", `${170 + (i % 2) * 70}px`);
      orb.style.setProperty("--orb-dur", `${16 + i * 3}s`);
      orb.style.setProperty("--orb-delay", `${i * 1.5}s`);
      orb.style.setProperty("--orb-dx", `${(i % 2 === 0 ? 1 : -1) * 32}px`);
      orb.style.setProperty("--orb-dy", `${(i % 2 === 0 ? -1 : 1) * 26}px`);
      atmosphere.appendChild(orb);
    }

    // 7 gentle continuous falling hearts (burgundy, crimson, pink)
    const heartColors = ["#6E183B", "#A52A52", "#E58AA9"];
    for (let i = 0; i < 7; i += 1) {
      const heart = document.createElement("span");
      heart.className = "ambient-falling-heart";
      heart.textContent = "♥";
      heart.style.left = `${8 + ((i * 13) % 86)}vw`;
      heart.style.color = heartColors[i % heartColors.length];
      heart.style.fontSize = `${12 + (i % 3) * 3}px`;
      heart.style.setProperty("--af-dur", `${10 + (i % 4) * 2.2}s`);
      heart.style.setProperty("--af-delay", `${(i * 1.4).toFixed(1)}s`);
      heart.style.setProperty("--af-opacity", `${0.26 + (i % 3) * 0.1}`);
      heart.style.setProperty("--af-drift", `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 3) * 12)}px`);
      atmosphere.appendChild(heart);
    }

    // Click anywhere on empty background -> small floating hearts
    document.addEventListener("click", (e) => {
      if (prefersReducedMotion || document.visibilityState === "hidden") return;
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (
        target.closest(
          "a, button, input, textarea, select, label, [role='button'], .modal-dialog, .floating-music-player"
        )
      ) {
        return;
      }

      const available = Math.max(0, MAX_ANIMATED_HEARTS - getActiveAnimatedCount());
      const spawnCount = Math.min(3, available);
      const clickColors = ["#E58AA9", "#A52A52", "#D7B477"];

      for (let i = 0; i < spawnCount; i += 1) {
        const heart = document.createElement("span");
        heart.className = "click-heart-particle";
        heart.textContent = "♥";
        heart.style.left = `${e.clientX + (i - 1) * 10}px`;
        heart.style.top = `${e.clientY - 6}px`;
        heart.style.color = clickColors[i % clickColors.length];
        heart.style.setProperty("--cdx", `${(i - 1) * 18}px`);
        heart.style.setProperty("--cdy", `${-36 - i * 10}px`);
        document.body.appendChild(heart);
        window.setTimeout(() => {
          if (heart.parentNode) heart.parentNode.removeChild(heart);
        }, 880);
      }
    });
  }

  // 17. Web Audio API Romantic Piano Engine & Floating Player
  function initRomanticPianoPlayer() {
    const toolbarBtn = document.getElementById("musicToggleBtn");
    const toolbarLabel = document.getElementById("musicToggleLabel");
    const floatingPlayer = document.getElementById("floatingMusicPlayer");
    const floatingPlayBtn = document.getElementById("floatingPlayBtn");
    const floatingMuteBtn = document.getElementById("floatingMuteBtn");
    const volumeRange = document.getElementById("floatingVolumeRange");

    let audioCtx = null;
    let masterGain = null;
    let dryBus = null;
    let reverbSend = null;
    let stepTimer = null;
    let isPlaying = false;
    let isMuted = false;
    let volumeLevel = volumeRange ? Number(volumeRange.value) / 100 : 0.65;
    let phraseIndex = 0;
    let stepIndex = 0;

    // Gentle romantic chord phrases in D major / B minor (frequencies in Hz)
    const phrases = [
      // Phrase A: Bm7 -> Gmaj7 -> Dmaj9 -> Aadd9
      [246.94, 293.66, 369.99, 440.0, 196.0, 293.66, 369.99, 493.88, 293.66, 369.99, 440.0, 659.25, 220.0, 329.63, 440.0, 493.88],
      // Phrase B: Em9 -> A13 -> Dmaj7 -> F#m7 (subtle variation)
      [164.81, 246.94, 329.63, 493.88, 220.0, 329.63, 369.99, 554.37, 293.66, 440.0, 554.37, 587.33, 185.0, 277.18, 369.99, 440.0]
    ];

    function getTargetGain() {
      return isMuted ? 0.0001 : Math.max(0.0001, volumeLevel * 0.28);
    }

    function ensureAudioGraph() {
      if (audioCtx) return true;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;

      audioCtx = new AudioCtx();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);

      const warmthFilter = audioCtx.createBiquadFilter();
      warmthFilter.type = "lowpass";
      warmthFilter.frequency.setValueAtTime(1750, audioCtx.currentTime);
      warmthFilter.Q.setValueAtTime(0.7, audioCtx.currentTime);

      dryBus = audioCtx.createGain();
      dryBus.gain.setValueAtTime(0.85, audioCtx.currentTime);

      const delayNode = audioCtx.createDelay(1.0);
      delayNode.delayTime.setValueAtTime(0.32, audioCtx.currentTime);

      const feedbackGain = audioCtx.createGain();
      feedbackGain.gain.setValueAtTime(0.24, audioCtx.currentTime);

      const echoFilter = audioCtx.createBiquadFilter();
      echoFilter.type = "lowpass";
      echoFilter.frequency.setValueAtTime(1150, audioCtx.currentTime);

      reverbSend = audioCtx.createGain();
      reverbSend.gain.setValueAtTime(0.32, audioCtx.currentTime);

      dryBus.connect(warmthFilter);
      reverbSend.connect(delayNode);
      delayNode.connect(echoFilter);
      echoFilter.connect(warmthFilter);
      echoFilter.connect(feedbackGain);
      feedbackGain.connect(delayNode);

      warmthFilter.connect(masterGain);
      masterGain.connect(audioCtx.destination);
      return true;
    }

    function playPianoNote(freq, durationSec) {
      if (!audioCtx || !dryBus || !reverbSend || !isPlaying) return;
      const now = audioCtx.currentTime;

      const bodyOsc = audioCtx.createOscillator();
      bodyOsc.type = "triangle";
      bodyOsc.frequency.setValueAtTime(freq, now);

      const overtoneOsc = audioCtx.createOscillator();
      overtoneOsc.type = "sine";
      overtoneOsc.frequency.setValueAtTime(freq * 2, now);

      const overtoneGain = audioCtx.createGain();
      overtoneGain.gain.setValueAtTime(0.16, now);

      const noteEnv = audioCtx.createGain();
      noteEnv.gain.setValueAtTime(0.0001, now);
      noteEnv.gain.linearRampToValueAtTime(0.52, now + 0.035);
      noteEnv.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      bodyOsc.connect(noteEnv);
      overtoneOsc.connect(overtoneGain);
      overtoneGain.connect(noteEnv);

      noteEnv.connect(dryBus);
      noteEnv.connect(reverbSend);

      bodyOsc.start(now);
      overtoneOsc.start(now);
      bodyOsc.stop(now + durationSec + 0.05);
      overtoneOsc.stop(now + durationSec + 0.05);
    }

    function scheduleNextNote() {
      if (!isPlaying) return;
      const phrase = phrases[phraseIndex];
      const baseFreq = phrase[stepIndex];
      // Subtle human touch: occasional soft octave lift on bar peaks
      const noteFreq = stepIndex % 4 === 3 && Math.random() > 0.62 ? baseFreq * 1.5 : baseFreq;
      playPianoNote(noteFreq, 2.8);

      stepIndex += 1;
      if (stepIndex >= phrase.length) {
        stepIndex = 0;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }

      const nextIntervalMs = stepIndex % 4 === 0 ? 1150 : 820;
      stepTimer = window.setTimeout(scheduleNextNote, nextIntervalMs);
    }

    function syncPlayerUI() {
      if (toolbarBtn) toolbarBtn.setAttribute("aria-pressed", String(isPlaying));
      if (toolbarLabel) toolbarLabel.textContent = isPlaying ? "إيقاف الموسيقى" : "تشغيل الموسيقى";
      if (floatingPlayBtn) {
        floatingPlayBtn.setAttribute("aria-pressed", String(isPlaying));
        floatingPlayBtn.textContent = isPlaying ? "إيقاف" : "تشغيل";
        floatingPlayBtn.setAttribute("aria-label", isPlaying ? "إيقاف موسيقى البيانو" : "تشغيل موسيقى البيانو");
      }
      if (floatingMuteBtn) {
        floatingMuteBtn.setAttribute("aria-pressed", String(isMuted));
        floatingMuteBtn.textContent = isMuted ? "إلغاء الكتم" : "كتم";
      }
      if (floatingPlayer) {
        floatingPlayer.classList.toggle("is-playing", isPlaying && !isMuted);
      }
    }

    function startPiano() {
      if (!ensureAudioGraph()) {
        showToast("المتصفح لا يدعم Web Audio API");
        return;
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      isPlaying = true;
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.linearRampToValueAtTime(getTargetGain(), now + 0.9);
      if (stepTimer) window.clearTimeout(stepTimer);
      scheduleNextNote();
      syncPlayerUI();
    }

    function stopPiano() {
      isPlaying = false;
      if (stepTimer) {
        window.clearTimeout(stepTimer);
        stepTimer = null;
      }
      if (audioCtx && masterGain) {
        const now = audioCtx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
        masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.65);
      }
      syncPlayerUI();
    }

    function togglePlay() {
      if (isPlaying) {
        stopPiano();
      } else {
        startPiano();
      }
    }

    if (toolbarBtn) toolbarBtn.addEventListener("click", togglePlay);
    if (floatingPlayBtn) floatingPlayBtn.addEventListener("click", togglePlay);

    if (floatingMuteBtn) {
      floatingMuteBtn.addEventListener("click", () => {
        isMuted = !isMuted;
        if (audioCtx && masterGain && isPlaying) {
          const now = audioCtx.currentTime;
          masterGain.gain.cancelScheduledValues(now);
          masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
          masterGain.gain.linearRampToValueAtTime(getTargetGain(), now + 0.25);
        }
        syncPlayerUI();
      });
    }

    if (volumeRange) {
      volumeRange.addEventListener("input", () => {
        volumeLevel = Math.min(1, Math.max(0, Number(volumeRange.value) / 100));
        if (volumeLevel > 0 && isMuted) {
          isMuted = false;
        }
        if (audioCtx && masterGain && isPlaying) {
          const now = audioCtx.currentTime;
          masterGain.gain.cancelScheduledValues(now);
          masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
          masterGain.gain.linearRampToValueAtTime(getTargetGain(), now + 0.15);
        }
        syncPlayerUI();
      });
    }

    document.addEventListener("visibilitychange", () => {
      if (!audioCtx || !isPlaying) return;
      if (document.visibilityState === "hidden") {
        audioCtx.suspend();
      } else if (document.visibilityState === "visible") {
        audioCtx.resume();
      }
    });

    syncPlayerUI();
  }

  // 18. Extra Interactions: Heart Like Burst, Falling Hearts Rain, Share
  function initHeartAndShare() {
    const likeBtn = document.getElementById("likeHeartBtn");
    const likeCountEl = document.getElementById("likeCount");
    const rainBtn = document.getElementById("rainHeartsBtn");
    const rainContainer = document.getElementById("heartsRainContainer");
    const shareBtn = document.getElementById("shareSiteBtn");

    let likes = Number(safeStorageGet(window.localStorage, STORAGE_KEYS.likes, "0")) || 0;
    if (likeCountEl) likeCountEl.textContent = String(likes);

    if (likeBtn && likeCountEl) {
      likeBtn.addEventListener("click", () => {
        likes += 1;
        likeCountEl.textContent = String(likes);
        safeStorageSet(window.localStorage, STORAGE_KEYS.likes, String(likes));
        likeBtn.classList.remove("is-bursting");
        void likeBtn.offsetWidth;
        likeBtn.classList.add("is-bursting");
        spawnHeartBurst(likeBtn, 7);
      });
    }

    if (rainBtn && rainContainer) {
      rainBtn.addEventListener("click", () => {
        if (prefersReducedMotion) {
          showToast("القلوب متوقفة احترامًا لإعدادات تقليل الحركة");
          return;
        }
        if (document.visibilityState === "hidden") return;

        const allowed = Math.max(0, MAX_ANIMATED_HEARTS - getActiveAnimatedCount());
        const batchCount = Math.min(6, allowed);
        if (batchCount === 0) {
          showToast("السماء مليانة قلوب دلوقتي");
          return;
        }

        const rainColors = ["#6E183B", "#A52A52", "#E58AA9", "#D7B477"];
        for (let i = 0; i < batchCount; i += 1) {
          const heart = document.createElement("span");
          heart.className = "falling-heart";
          heart.textContent = "♥";
          heart.style.left = `${Math.round(Math.random() * 94 + 3)}vw`;
          heart.style.color = rainColors[i % rainColors.length];
          heart.style.fontSize = `${14 + (i % 4) * 4}px`;
          const dur = 3.2 + Math.random() * 1.6;
          heart.style.setProperty("--fall-dur", `${dur.toFixed(2)}s`);
          heart.style.setProperty("--drift", `${Math.round((Math.random() - 0.5) * 60)}px`);
          rainContainer.appendChild(heart);

          window.setTimeout(() => {
            if (heart.parentNode === rainContainer) {
              rainContainer.removeChild(heart);
            }
          }, dur * 1000 + 150);
        }
      });
    }

    if (shareBtn) {
      shareBtn.addEventListener("click", () => {
        const shareData = {
          title: `${siteData.names.first} و${siteData.names.second}`,
          text: "في حكايات بتبدأ بالصدفة، وتفضل تكبر بكل تفصيلة حلوة... شوفوا حكايتنا.",
          url: window.location.href
        };
        if (navigator.share && typeof navigator.share === "function") {
          navigator
            .share(shareData)
            .catch(() => copyTextToClipboard(window.location.href));
        } else {
          copyTextToClipboard(window.location.href);
        }
      });
    }
  }

  // 19. Smooth Cinematic Scroll Reveal via IntersectionObserver
  function initScrollReveal() {
    const extraRevealSelectors = [
      ".section-header",
      ".letter-paper",
      ".polaroid-card",
      ".surprise-card",
      ".quiz-card",
      ".occasions-card",
      ".secret-letter-wrapper",
      ".wish-card"
    ];
    extraRevealSelectors.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el, idx) => {
        el.classList.add("reveal-on-scroll");
        if (!prefersReducedMotion) {
          el.style.transitionDelay = `${Math.min(idx * 45, 180)}ms`;
        }
      });
    });

    const targets = document.querySelectorAll(".reveal-on-scroll");
    if (targets.length === 0) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  // Initialize App
  initLoadingScreen();
  initTheme();
  initNavigation();
  initCountersAndStaticLabels();
  renderTimeline();
  initMessagesSection();
  initGallery();
  initSurprisesAndRandomMemory();
  initQuiz();
  initOccasions();
  initSecretLetter();
  initWishes();
  initCreativeExtras();
  initGuestbook();
  initRomanticAtmosphere();
  initRomanticPianoPlayer();
  initHeartAndShare();
  initScrollReveal();
  initIntro();
})();
