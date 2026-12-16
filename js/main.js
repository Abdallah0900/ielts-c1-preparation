/* IELTS C1 — Arabic RTL study reference
   Loads the JSON databases and renders every entry as a readable card.
   No JSON is ever shown on screen: any failure becomes an Arabic message. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* Arabic labels for the English codes used inside the data files      */
  /* ------------------------------------------------------------------ */
  var L = {
    topic: {
      conditionals: 'الجمل الشرطية',
      passive: 'المبني للمجهول',
      relative_clauses: 'جمل الوصل',
      participle_clauses: 'الجمل الوصفية بالمشتقات',
      modals: 'الأفعال الناقصة',
      nominalisation: 'التحويل الاسمي',
      concession: 'التنازل والاستدراك',
      cleft: 'التركيب التوكيدي',
      hedging: 'التحوّط والتخفيف',
      tenses: 'الأزمنة',
      subordination: 'الجمل التابعة',
      coordination: 'الربط بالعطف',
      inversion: 'التقديم والتأخير'
    },
    classification: {
      CORE_FOR_IELTS_7_PLUS: 'أساسي لباند 7+',
      USEFUL_FOR_IELTS_7_8: 'مفيد لباند 7–8',
      ADVANCED_C1: 'متقدم C1'
    },
    grammarError: {
      double_would: 'استخدام would مرتين في نفس الشرط',
      tense_mismatch: 'عدم تطابق الأزمنة',
      active_passive_confusion: 'خلط المبني للمجهول بالمعلوم',
      comma_omission: 'نسيان الفاصلة',
      dangling_participle: 'مشتق معلّق بلا فاعل واضح',
      must_have_knew: 'must have + الماضي البسيط بدل التصريف الثالث',
      incorrect_formation: 'صياغة الكلمة بشكل خاطئ',
      double_conjunction: 'استخدام أداتي ربط معًا',
      overuse: 'إفراط في الاستخدام',
      over_hedging: 'إفراط في التحوّط',
      have_saw_yesterday: 'have + ماضي بسيط مع زمن محدد',
      wrong_sequence: 'ترتيب زمني خاطئ',
      overuse_will: 'إفراط في will بدل الصيغة الأدق',
      stative_continuous: 'أفعال الحالة في صيغة المستمر',
      interrupted_action_confusion: 'خلط الحدث المتقطع بالمستمر',
      rare_at_b2_plus: 'صيغة نادرة فوق مستوى B2',
      confusion_with_present_perfect: 'خلط مع المضارع التام',
      if_will_heat: 'will بعد if في الحالة الصفرية',
      if_will_act: 'will بعد if في الحالة الأولى',
      if_would_invest: 'would بعد if في الحالة الثانية',
      unless_dont: 'unless مع don\u2019t',
      wish_would_self: 'wish + would عن نفسك',
      can_to: 'can + to',
      may_be_happen: 'تركيب may be happen',
      must_to_be: 'must + to be زائدة',
      must_vs_have_to: 'خلط must مع have to',
      should_have_went: 'should have + الماضي البسيط',
      overuse_could: 'إفراط في could',
      informal_register: 'لغة غير رسمية في الكتابة',
      is_produce: 'is + المصدر بدل التصريف الثالث',
      has_being: 'has being بدل has been',
      is_said_that: 'تركيب مبني للمجهول خاطئ',
      have_object_verb: 'ترتيب خاطئ للفعل السببي',
      missing_pronoun: 'حذف ضمير الوصل',
      that_non_defining: 'that في جملة غير محددة',
      whose_vs_whos: 'خلط whose مع who\u2019s',
      due_to_clause: 'due to + جملة كاملة',
      although_but: 'although مع but',
      despite_of: 'despite of',
      word_order: 'ترتيب كلمات خاطئ'
    },
    errorType: {
      task_misunderstanding: 'فهم خاطئ للمطلوب',
      insufficient_development: 'تطوير ناقص للأفكار',
      memorized_essay: 'مقال محفوظ',
      off_topic: 'خروج عن الموضوع',
      weak_thesis: 'أطروحة ضعيفة',
      no_overview: 'لا يوجد Overview',
      data_overload: 'حشو أرقام من الرسم',
      missing_topic_sentence: 'فقرة بلا جملة موضوع',
      mechanical_linking: 'روابط ميكانيكية',
      poor_referencing: 'إحالات ضعيفة',
      over_paraphrasing: 'إعادة صياغة مبالغ فيها',
      thesaurus_synonym: 'مرادفات من القاموس بلا فهم',
      informal_register: 'لغة غير رسمية',
      repetition: 'تكرار',
      wrong_collocation: 'متلازمة لفظية خاطئة',
      word_class_error: 'نوع الكلمة خاطئ',
      article_error: 'خطأ في أدوات التعريف',
      preposition_error: 'خطأ في حرف الجر',
      subject_verb_agreement: 'عدم تطابق الفاعل والفعل',
      tense_shift: 'تنقل غير مبرر بين الأزمنة',
      run_on_sentence: 'جملة مفرطة الطول',
      comma_splice: 'وصل جملتين بفاصلة فقط',
      spelling_error: 'خطأ إملائي',
      no_conclusion: 'لا خاتمة',
      memorized_answers: 'إجابات محفوظة',
      one_word_answers: 'إجابات بكلمة واحدة',
      over_hesitation: 'تردد مفرط',
      forced_idioms: 'تعبيرات اصطلاحية مقحمة',
      informal_slang: 'عامية غير مناسبة',
      tense_errors: 'أخطاء في الأزمنة',
      no_complex_grammar: 'لا تراكيب معقدة',
      missing_endings: 'إسقاط نهايات الكلمات',
      monotone_intonation: 'نغمة مسطحة',
      unclear_stress: 'نبر غير واضح',
      no_part3_depth: 'لا عمق في الجزء الثالث',
      ignoring_question: 'تجاهل السؤال',
      unnatural_complexity: 'تعقيد مصطنع',
      chasing_missed_answer: 'مطاردة إجابة فاتت',
      spelling: 'خطأ إملائي في الإجابة',
      word_limit_violation: 'تجاوز حد الكلمات',
      distractor_fallacy: 'الوقوع في فخ المشتتات',
      TFNG_confusion: 'خلط True / False / Not Given',
      time_overrun: 'تجاوز الوقت',
      keyword_only_matching: 'مطابقة الكلمة المفتاحية فقط',
      not_reading_questions_first: 'عدم قراءة الأسئلة أولًا',
      overthinking: 'تفكير زائد',
      leaving_blanks: 'ترك فراغات بدون إجابة'
    },
    criterion: {
      'Task Response': 'استجابة المهمة',
      'Task Achievement': 'إنجاز المهمة',
      'Coherence & Cohesion': 'الترابط والتماسك',
      'Lexical Resource': 'الثروة اللغوية',
      'GRA': 'دقة القواعد',
      'GRA / Pronunciation': 'القواعد والنطق',
      'Pronunciation': 'النطق',
      'Listening': 'الاستماع',
      'Reading': 'القراءة'
    },
    impact: {
      'Band 6 max': 'سقف 6.0',
      'Band 6 max if frequent': 'سقف 6.0 لو تكرر',
      'Band 5 or lower': '5.0 أو أقل',
      'Band 5 max': 'سقف 5.0',
      'Band 5-6': 'بين 5.0 و6.0',
      'Severe penalty': 'خصم كبير',
      'Band 7 descriptors note overuse': 'وصف باند 7 يحذّر من الإفراط',
      'Weakens argument': 'يُضعف الحجة',
      'Distorts meaning': 'يشوّه المعنى',
      'Sounds unnatural': 'يبدو غير طبيعي',
      'Intelligibility': 'يضر بالفهم',
      'Multiple lost marks': 'ضياع درجات متعددة',
      'Systematic lost marks': 'ضياع درجات متكرر',
      'Lost mark even if heard correctly': 'درجة تضيع رغم صحة السماع',
      'Lost mark': 'ضياع درجة',
      'Lost marks': 'ضياع درجات',
      'Unanswered questions': 'أسئلة بلا إجابة',
      'Time waste': 'إهدار وقت'
    },
    register: {
      formal_academic: 'أكاديمي رسمي',
      neutral: 'محايد',
      formal_literary: 'رسمي أدبي',
      neutral_formal: 'رسمي محايد',
      informal_neutral: 'عامي محايد',
      informal: 'عامي'
    },
    pos: { noun: 'اسم', adjective: 'صفة', verb: 'فعل' },
    skill: { listening: 'استماع', reading: 'قراءة', writing: 'كتابة', speaking: 'تحدث' },
    usefulness: { high: 'فائدة عالية', medium: 'فائدة متوسطة', low: 'فائدة منخفضة' },
    relevance: { high: 'عالية', medium: 'متوسطة', low: 'منخفضة' },
    feature: {
      word_stress: 'نبر الكلمة',
      sentence_stress: 'نبر الجملة',
      intonation: 'التنغيم',
      connected_speech: 'الكلام المتصل',
      weak_forms: 'الصيغ الضعيفة',
      vowel_sounds: 'أصوات الحروف المتحركة',
      consonant_sounds: 'أصوات الحروف الساكنة',
      word_endings: 'نهايات الكلمات',
      rhythm: 'الإيقاع',
      chunking: 'تقطيع الجمل',
      silent_letters: 'حروف صامتة',
      schwa: 'صوت الـ Schwa',
      consonant_clusters: 'تجمعات الحروف الساكنة',
      elision: 'الحذف (Elision)',
      assimilation: 'المماثلة (Assimilation)',
      intonation_questions: 'تنغيم الأسئلة',
      intonation_lists: 'تنغيم القوائم',
      pausing: 'الوقفات'
    },
    wfType: { prefix: 'سابقة', suffix: 'لاحقة', nominalisation: 'تحويل اسمي', negation: 'نفي' },
    cost: { free: 'مجاني', paid: 'مدفوع', freemium: 'مجاني جزئيًا' },
    level: { all: 'كل المستويات', b2: 'B2', c1: 'C1' }
  };

  /* ------------------------------------------------------------------ */
  /* small DOM helpers                                                   */
  /* ------------------------------------------------------------------ */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null && text !== '') n.textContent = String(text);
    return n;
  }

  function en(tag, cls, text) {
    var n = el(tag, (cls ? cls + ' ' : '') + 'en', text);
    n.setAttribute('dir', 'ltr');
    return n;
  }

  function chip(text, variant) {
    return el('span', 'chip' + (variant ? ' ' + variant : ''), text);
  }

  function enChip(text, variant) {
    return chip(text, (variant ? variant + ' ' : '') + 'en');
  }

  function row(labelText, node) {
    var r = el('div', 'row');
    if (labelText) r.appendChild(el('span', 'label', labelText));
    r.appendChild(node);
    return r;
  }

  function quote(text, variant) {
    var d = el('div', 'quote' + (variant ? ' ' + variant : ''));
    d.appendChild(en('p', null, text));
    return d;
  }

  function chips(items, variant) {
    var box = el('div', 'chips');
    items.forEach(function (it) {
      box.appendChild(typeof it === 'string' ? enChip(it, variant) : it);
    });
    return box;
  }

  function pretty(code) {
    if (code === undefined || code === null || code === '') return '';
    return String(code).replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function label(map, code) {
    if (code === undefined || code === null) return '';
    return map[code] || pretty(code);
  }

  function isText(v) { return typeof v === 'string' && v.trim() !== ''; }

  /* ------------------------------------------------------------------ */
  /* one card per database                                               */
  /* ------------------------------------------------------------------ */
  function grammarCard(e) {
    var c = el('article', 'card');
    var top = el('div', 'card-top');
    top.appendChild(chip(label(L.topic, e.topic) || 'قاعدة'));
    if (isText(e.subtopic)) top.appendChild(enChip(pretty(e.subtopic), 'muted'));
    if (isText(e.cefr)) top.appendChild(enChip(e.cefr, 'muted'));
    if (isText(e.classification)) top.appendChild(chip(label(L.classification, e.classification), 'muted'));
    c.appendChild(top);

    c.appendChild(en('h3', 'card-title', isText(e.structure) ? e.structure : label(L.topic, e.topic)));
    if (isText(e.meaning)) c.appendChild(row('المعنى', en('p', 'text', e.meaning)));
    if (isText(e.example)) c.appendChild(row('مثال', quote(e.example)));

    var errs = (e.common_errors || []).map(function (code) { return label(L.grammarError, code); }).filter(Boolean);
    if (errs.length) c.appendChild(row('الخطأ الشائع', quote(errs.join(' · '), 'err')));

    var rel = e.ielts_relevance || {};
    var relChips = [];
    if (rel.writing) relChips.push('كتابة: ' + label(L.relevance, rel.writing));
    if (rel.speaking) relChips.push('محادثة: ' + label(L.relevance, rel.speaking));
    if (relChips.length) c.appendChild(row('أهميته في الامتحان', chips(relChips, 'muted')));
    return c;
  }

  function vocabularyCard(e) {
    var c = el('article', 'card');
    var top = el('div', 'card-top');
    if (isText(e.topic)) top.appendChild(enChip(pretty(e.topic)));
    if (isText(e.pos)) top.appendChild(chip(label(L.pos, e.pos), 'muted'));
    if (isText(e.cefr)) top.appendChild(enChip(e.cefr, 'muted'));
    if (isText(e.register)) top.appendChild(chip(label(L.register, e.register), 'muted'));
    if (isText(e.ielts_usefulness)) top.appendChild(chip(label(L.usefulness, e.ielts_usefulness), 'muted'));
    c.appendChild(top);

    var title = en('h3', 'card-title');
    title.appendChild(el('span', 'term', e.word));
    if (isText(e.ipa)) {
      var ipa = en('span', 'ipa', ' ' + e.ipa);
      ipa.style.color = 'var(--muted)';
      ipa.style.fontSize = '14px';
      ipa.style.fontWeight = '400';
      title.appendChild(ipa);
    }
    c.appendChild(title);

    if (isText(e.def)) c.appendChild(row('المعنى', en('p', 'text', e.def)));
    if (isText(e.example)) c.appendChild(row('مثال', quote(e.example)));
    if (e.collocations && e.collocations.length) c.appendChild(row('متلازمات شائعة', chips(e.collocations)));

    var fam = e.word_family || {};
    var famBits = Object.keys(fam).filter(function (k) { return isText(fam[k]); })
      .map(function (k) { return fam[k] + ' (' + k + ')'; });
    if (famBits.length) c.appendChild(row('عائلة الكلمة', en('p', 'text', famBits.join(' · '))));
    return c;
  }

  function collocationCard(e) {
    var c = el('article', 'card');
    var top = el('div', 'card-top');
    if (isText(e.type)) top.appendChild(enChip(e.type, 'muted'));
    if (isText(e.register)) top.appendChild(chip(label(L.register, e.register), 'muted'));
    if (isText(e.ielts)) top.appendChild(chip('أهمية: ' + label(L.relevance, e.ielts), 'muted'));
    c.appendChild(top);

    c.appendChild(en('h3', 'card-title', e.collocation));
    if (isText(e.meaning)) c.appendChild(row('المعنى', en('p', 'text', e.meaning)));
    if (isText(e.example)) c.appendChild(row('مثال', quote(e.example)));
    return c;
  }

  function phrasalCard(e) {
    var c = el('article', 'card');
    var top = el('div', 'card-top');
    if (isText(e.register)) top.appendChild(chip(label(L.register, e.register), isText(e.register) && e.register.indexOf('informal') === 0 ? 'warn' : 'muted'));
    if (isText(e.ielts_use)) top.appendChild(enChip(e.ielts_use, 'muted'));
    c.appendChild(top);

    c.appendChild(en('h3', 'card-title', e.phrasal_verb));
    if (isText(e.meaning)) c.appendChild(row('المعنى', en('p', 'text', e.meaning)));
    if (isText(e.example)) c.appendChild(row('مثال', quote(e.example)));
    if (isText(e.formal_alternative)) c.appendChild(row('البديل الرسمي في الكتابة', quote(e.formal_alternative, 'ok')));
    return c;
  }

  function wordFormationCard(e) {
    var c = el('article', 'card');
    var top = el('div', 'card-top');
    if (isText(e.type)) top.appendChild(chip(label(L.wfType, e.type)));
    if (isText(e.ielts_relevance)) top.appendChild(enChip(e.ielts_relevance, 'muted'));
    c.appendChild(top);

    c.appendChild(en('h3', 'card-title', e.affix));
    if (isText(e.meaning)) c.appendChild(row('المعنى', en('p', 'text', e.meaning)));
    if (e.examples && e.examples.length) c.appendChild(row('أمثلة', chips(e.examples)));
    var errs = (e.common_errors || []).filter(isText);
    if (errs.length) c.appendChild(row('الخطأ الشائع', chips(errs.map(function (x) { return enChip(x); }), 'warn')));
    return c;
  }

  function pronunciationCard(e) {
    var c = el('article', 'card');
    var top = el('div', 'card-top');
    if (isText(e.feature)) top.appendChild(enChip(pretty(e.feature)));
    c.appendChild(top);

    c.appendChild(el('h3', 'card-title', label(L.feature, e.feature)));
    if (isText(e.description)) c.appendChild(row('الشرح', en('p', 'text', e.description)));
    if (isText(e.example)) c.appendChild(row('مثال', quote(e.example)));
    if (isText(e.band_7_requirement)) c.appendChild(row('معيار باند 7', quote(e.band_7_requirement, 'ok')));
    if (isText(e.common_error)) c.appendChild(row('الخطأ الشائع', quote(e.common_error, 'err')));
    return c;
  }

  function strategyCard(e) {
    var c = el('article', 'card');
    var top = el('div', 'card-top');
    if (isText(e.skill)) top.appendChild(chip(label(L.skill, e.skill)));
    if (isText(e.band_relevance)) top.appendChild(chip('باند ' + e.band_relevance, 'muted'));
    c.appendChild(top);

    c.appendChild(en('h3', 'card-title', e.strategy));
    if (isText(e.purpose)) c.appendChild(row('الهدف', en('p', 'text', e.purpose)));
    if (isText(e.description)) c.appendChild(row('إزاي تنفّذها', en('p', 'text', e.description)));
    if (isText(e.common_mistake)) c.appendChild(row('الغلط الشائع', quote(e.common_mistake, 'err')));
    return c;
  }

  function errorCard(e) {
    var c = el('article', 'card');
    var top = el('div', 'card-top');
    if (isText(e.type)) top.appendChild(chip(label(L.errorType, e.type)));
    if (isText(e.criterion)) top.appendChild(chip(label(L.criterion, e.criterion), 'muted'));
    if (isText(e.impact)) top.appendChild(chip(label(L.impact, e.impact), 'warn'));
    c.appendChild(top);

    if (isText(e.incorrect)) c.appendChild(row('الشكل الغلط', quote(e.incorrect, 'err')));
    if (isText(e.correct)) c.appendChild(row('التصحيح', quote(e.correct, 'ok')));
    if (isText(e.cause)) c.appendChild(row('السبب', en('p', 'text', e.cause)));
    if (isText(e.strategy)) c.appendChild(row('العلاج', en('p', 'text', e.strategy)));
    return c;
  }

  function resourceCard(e) {
    var c = el('article', 'card');
    var top = el('div', 'card-top');
    if (isText(e.organization)) top.appendChild(enChip(e.organization));
    if (isText(e.level)) top.appendChild(chip(label(L.level, e.level) || e.level, 'muted'));
    if (isText(e.cost)) top.appendChild(chip(label(L.cost, e.cost) || e.cost, 'muted'));
    c.appendChild(top);

    c.appendChild(en('h3', 'card-title', e.name));
    if (e.skills && e.skills.length) {
      c.appendChild(row('المهارات', chips(e.skills.map(function (s) { return label(L.skill, s); }), 'muted')));
    }
    if (isText(e.url)) {
      var a = el('a', 'card-link', 'زيارة الموقع ↗');
      a.href = e.url;
      a.target = '_blank';
      a.rel = 'noopener';
      c.appendChild(a);
    }
    return c;
  }

  /* ------------------------------------------------------------------ */
  /* ordering: level first (B1 → B2 → C1), then alphabetical             */
  /* ------------------------------------------------------------------ */
  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var WF_TYPES = ['prefix', 'suffix', 'nominalisation', 'negation'];
  var SKILLS = ['listening', 'reading', 'writing', 'speaking'];
  var CRITERIA = ['Task Response', 'Task Achievement', 'Coherence & Cohesion', 'Lexical Resource',
    'GRA', 'GRA / Pronunciation', 'Pronunciation', 'Listening', 'Reading'];
  var PRON_FEATURES = [];

  function levelRank(v) {
    if (v === undefined || v === null || v === '') return 90;
    var s = String(v).toUpperCase().replace(/\s+/g, '');
    if (s.indexOf('ALL') === 0) return 0;
    var m = s.match(/^(A1|A2|B1|B2|C1|C2)/);
    return m ? LEVELS.indexOf(m[1]) + 1 : 80;
  }

  function alpha(v) {
    return String(v === undefined || v === null ? '' : v)
      .toLowerCase()
      .replace(/^[^0-9a-z\u0621-\u064a]+/, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function rankIn(list, v) {
    var i = list.indexOf(v);
    return i === -1 ? list.length : i;
  }

  function compareKeys(a, b) {
    for (var i = 0; i < a.length; i++) {
      if (a[i] === b[i]) continue;
      return a[i] < b[i] ? -1 : 1;
    }
    return 0;
  }

  function errorKey(e) {
    return [rankIn(CRITERIA, e.criterion), alpha(e.incorrect)];
  }

  var SORT_KEY = {
    'grammar': function (e) { return [levelRank(e.cefr), alpha(e.structure || e.topic)]; },
    'vocabulary': function (e) { return [levelRank(e.cefr), alpha(e.word)]; },
    'collocations': function (e) { return [alpha(e.collocation)]; },
    'phrasal-verbs': function (e) { return [alpha(e.phrasal_verb)]; },
    'word-formation': function (e) { return [rankIn(WF_TYPES, e.type), alpha(e.affix)]; },
    'pronunciation': function (e) {
      var i = PRON_FEATURES.indexOf(e.feature);
      return [i === -1 ? 99 : i, alpha(e.description)];
    },
    'strategies': function (e) { return [rankIn(SKILLS, e.skill), alpha(e.strategy)]; },
    'writing-errors': errorKey,
    'speaking-errors': errorKey,
    'listening-reading-errors': errorKey,
    'resources': function (e) { return [levelRank(e.level), alpha(e.name)]; }
  };

  function sortEntries(key, entries) {
    var keyFn = SORT_KEY[key];
    if (!keyFn) return entries.slice();
    if (key === 'pronunciation' && !PRON_FEATURES.length) {
      entries.forEach(function (e) {
        if (PRON_FEATURES.indexOf(e.feature) === -1) PRON_FEATURES.push(e.feature);
      });
    }
    return entries
      .map(function (e, i) { return { e: e, k: keyFn(e), i: i }; })
      .sort(function (a, b) { return compareKeys(a.k, b.k) || (a.i - b.i); })
      .map(function (w) { return w.e; });
  }

  /* data comes from the JSON files, or from a bundled copy inside the app */
  function fetchData(path) {
    var bundled = window.__IELTS_DATA__;
    if (bundled && Object.prototype.hasOwnProperty.call(bundled, path)) {
      return Promise.resolve(bundled[path]);
    }
    return fetch(path, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  /* ------------------------------------------------------------------ */
  /* database registry                                                   */
  /* ------------------------------------------------------------------ */
  var DATABASES = {
    'grammar': { path: 'data/grammar/grammar.json', render: grammarCard, limit: 9 },
    'vocabulary': { path: 'data/vocabulary/vocabulary.json', render: vocabularyCard, limit: 9 },
    'collocations': { path: 'data/collocations/collocations.json', render: collocationCard, limit: 9 },
    'phrasal-verbs': { path: 'data/phrasal-verbs/phrasal-verbs.json', render: phrasalCard, limit: 9 },
    'word-formation': { path: 'data/word-formation/word-formation.json', render: wordFormationCard, limit: 9 },
    'pronunciation': { path: 'data/pronunciation/pronunciation.json', render: pronunciationCard, limit: 9 },
    'strategies': { path: 'data/strategies/strategies.json', render: strategyCard, limit: 9 },
    'writing-errors': { path: 'data/errors/writing-errors.json', render: errorCard, limit: 6 },
    'speaking-errors': { path: 'data/errors/speaking-errors.json', render: errorCard, limit: 6 },
    'listening-reading-errors': { path: 'data/errors/listening-reading-errors.json', render: errorCard, limit: 6 },
    'resources': { path: 'data/resources/resources.json', render: resourceCard, limit: 9 }
  };

  var sections = {};
  var searchTerm = '';

  function sectionState(key) {
    if (!sections[key]) sections[key] = { key: key, cards: [], entries: [], expanded: false, filtered: null };
    return sections[key];
  }

  function showState(grid, message, isError) {
    grid.innerHTML = '';
    grid.appendChild(el('p', 'state' + (isError ? ' error' : ''), message));
  }

  function paint(key) {
    var db = DATABASES[key];
    var st = sectionState(key);
    var grid = document.querySelector('[data-grid="' + key + '"]');
    if (!grid) return;
    var moreBtn = document.querySelector('[data-more="' + key + '"]');
    var countPill = document.querySelector('[data-count-for="' + key + '"]');

    if (st.failed) return;
    if (!st.cards.length) return;
    var list = st.filtered ? st.filtered : st.cards;
    var searching = searchTerm !== '';
    var visible = (st.expanded || searching) ? list.length : Math.min(db.limit, list.length);

    grid.innerHTML = '';
    if (!list.length) {
      if (!searching) showState(grid, 'القسم ده لسه فاضي.', false);
    } else {
      for (var i = 0; i < visible; i++) grid.appendChild(list[i].node);
    }

    if (moreBtn) {
      var hiddenCount = list.length - visible;
      if (!searching && hiddenCount > 0) {
        moreBtn.hidden = false;
        moreBtn.textContent = 'اعرض كل المداخل (' + list.length + ')';
      } else {
        moreBtn.hidden = true;
      }
    }

    if (countPill) {
      if (searching) {
        countPill.textContent = list.length ? list.length + ' نتيجة' : 'لا نتائج';
      } else {
        countPill.textContent = st.entries.length + ' مدخل';
      }
    }
  }

  function load(key) {
    var db = DATABASES[key];
    var st = sectionState(key);
    var grid = document.querySelector('[data-grid="' + key + '"]');
    if (!grid) return;

    fetchData(db.path)
      .then(function (data) {
        var entries = Array.isArray(data) ? data : (data && data.entries);
        if (!Array.isArray(entries) || !entries.length) throw new Error('empty');
        entries = sortEntries(key, entries);
        st.entries = entries;
        st.cards = [];
        entries.forEach(function (entry, i) {
          var node;
          try {
            node = db.render(entry);
          } catch (err) {
            node = el('article', 'card');
            node.appendChild(el('p', 'state error', 'المدخل رقم ' + (i + 1) + ' فيه مشكلة في البيانات ومش قادر يظهر.'));
          }
          node.dataset.idx = String(i);
          st.cards.push({ node: node, text: (node.textContent || '').toLowerCase() });
        });
        paint(key);
        updateErrorsPill();
        if (searchTerm) applySearch(searchTerm);
      })
      .catch(function () {
        st.failed = true;
        showState(grid, 'مش قادر أحمل مداخل القسم ده دلوقتي. جرّب تحديث الصفحة.', true);
        var pill = document.querySelector('[data-count-for="' + key + '"]');
        if (pill) pill.textContent = '—';
      });
  }

  function applySearch(term) {
    searchTerm = term.trim().toLowerCase();
    var total = 0;
    Object.keys(DATABASES).forEach(function (key) {
      var st = sectionState(key);
      if (!st.cards.length) { paint(key); return; }
      if (!searchTerm) {
        st.filtered = null;
      } else {
        st.filtered = st.cards.filter(function (c) { return c.text.indexOf(searchTerm) !== -1; });
        total += st.filtered.length;
      }
      paint(key);
    });

    setSearchVisibility();

    var status = document.getElementById('searchStatus');
    if (status) {
      if (!searchTerm) status.textContent = '';
      else status.textContent = total ? total + ' نتيجة' : 'لا نتائج';
    }

    var banner = document.getElementById('noResults');
    if (banner) banner.hidden = !(searchTerm && total === 0);
  }

  var ERROR_KEYS = ['writing-errors', 'speaking-errors', 'listening-reading-errors'];

  function setSearchVisibility() {
    var searching = searchTerm !== '';
    var errorsAny = false;

    Object.keys(DATABASES).forEach(function (key) {
      var st = sectionState(key);
      var grid = document.querySelector('[data-grid="' + key + '"]');
      if (!grid) return;
      var section = grid.closest ? grid.closest('.section') : null;
      var subHead = null;
      var prev = grid.previousElementSibling;
      if (prev && prev.classList && prev.classList.contains('sub-h')) subHead = prev;
      var matches = st.filtered ? st.filtered.length : st.cards.length;

      if (ERROR_KEYS.indexOf(key) !== -1) {
        var show = !searching || matches > 0 || st.failed;
        if (subHead) subHead.style.display = show ? '' : 'none';
        grid.style.display = show ? '' : 'none';
        if (matches > 0) errorsAny = true;
      } else if (section) {
        section.style.display = (!searching || matches > 0 || st.failed) ? '' : 'none';
      }
    });

    var errorsSection = document.getElementById('errors');
    if (errorsSection) {
      var allEmpty = searching && !errorsAny;
      errorsSection.style.display = allEmpty ? 'none' : '';
    }
  }

  function wireSearch() {
    var input = document.getElementById('q');
    if (!input) return;
    var timer = null;
    input.addEventListener('input', function () {
      window.clearTimeout(timer);
      var value = input.value;
      timer = window.setTimeout(function () { applySearch(value); }, 130);
    });
    input.addEventListener('search', function () { applySearch(input.value); });
  }

  function wireMoreButtons() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-more]'), function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-more');
        sectionState(key).expanded = true;
        paint(key);
      });
    });
  }

  function wireToTop() {
    var link = document.getElementById('toTop');
    if (!link) return;
    function onScroll() {
      link.hidden = window.scrollY < 700;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function updateErrorsPill() {
    var keys = ['writing-errors', 'speaking-errors', 'listening-reading-errors'];
    var pill = document.querySelector('[data-count-for="errors"]');
    if (!pill) return;
    var total = 0;
    var ready = 0;
    keys.forEach(function (k) {
      var st = sectionState(k);
      if (st.entries.length) { total += st.entries.length; ready++; }
    });
    if (ready === keys.length) pill.textContent = total + ' خطأ';
  }

  function boot() {
    wireSearch();
    wireMoreButtons();
    wireToTop();
    Object.keys(DATABASES).forEach(load);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
