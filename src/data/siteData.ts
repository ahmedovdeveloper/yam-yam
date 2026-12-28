export type Locale = 'ru' | 'uz' | 'en';

export interface PillarItem {
  number: string;
  title: string;
  description: string;
}

export interface StorySlide {
  id: string;
  tabLabel: string;
  title: string;
  paragraphs: string[];
  highlight: string;
}

export interface ProductionStep {
  number: string;
  title: string;
  detail: string;
}

export interface IngredientItem {
  name: string;
  role: string;
}

export interface IngredientDetail {
  id: 'flour' | 'salt' | 'potassium' | 'guar' | 'soda' | 'riboflavin';
  name: string;
  role: string;
  detail: string;
  symbol: string;
}

export interface IngredientsPageData {
  kicker: string;
  title: string;
  subtitle: string;
  backLabel: string;
  portionLabel: string;
  portions: { grams: number; label: string }[];
  nutritionTitle: string;
  nutritionNote: string;
  originalFactsNote: string;
  videoCtaTitle: string;
  videoCtaBody: string;
  cards: IngredientDetail[];
}

export interface NutritionMetric {
  key: 'protein' | 'carbs' | 'fat' | 'energy';
  value: number;
  unit: string;
  label: string;
  note?: string;
}

export interface PrepPreset {
  id: string;
  label: string;
  minutes: number;
  texture: string;
}

export interface PrepStep {
  number: string;
  title: string;
  detail: string;
}

export interface LocaleContent {
  langLabel: string;
  tagline: string;
  nav: {
    about: string;
    process: string;
    composition: string;
    cooking: string;
    contact: string;
    cta: string;
  };
  hero: {
    kicker: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    imageCaption: string;
  };
  pillars: PillarItem[];
  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
    imageAlt: string;
    certTitle: string;
    certItems: { code: string; scope: string }[];
  };
  story: {
    kicker: string;
    title: string;
    slides: StorySlide[];
    processTitle: string;
    processSubtitle: string;
    processImageAlt: string;
    steps: ProductionStep[];
  };
  nutrition: {
    kicker: string;
    title: string;
    ingredientsTitle: string;
    ingredientsNote: string;
    ingredients: IngredientItem[];
    imageAlt: string;
    valuesTitle: string;
    valuesSubtitle: string;
    metrics: NutritionMetric[];
    macroSplitLabel: string;
    kcalShareNote: string;
    viewFullPageCta: string;
  };
  ingredientsPage: IngredientsPageData;
  cooking: {
    kicker: string;
    title: string;
    description: string;
    imageAlt: string;
    videoTitle: string;
    videoCaption: string;
    timerTitle: string;
    timerSubtitle: string;
    presets: PrepPreset[];
    startLabel: string;
    pauseLabel: string;
    resetLabel: string;
    doneTitle: string;
    doneDetail: string;
    steps: PrepStep[];
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    companyName: string;
    addressLabel: string;
    address: string;
    phoneLabel: string;
    phone: string;
    phoneHref: string;
    emailLabel: string;
    email: string;
    websiteLabel: string;
    website: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneInputLabel: string;
    phonePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    successTitle: string;
    successBody: string;
    sendAnotherLabel: string;
    savedHistoryTitle: string;
    clearHistoryLabel: string;
    errors: {
      nameRequired: string;
      phoneInvalid: string;
      messageRequired: string;
    };
  };
  footer: {
    copyright: string;
    originalNote: string;
  };
}

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/image_af06fb39.png',
  productPack: '/assets/aistudio/image_2aefab03.png',
  commercialVideo: '/assets/aistudio/video-2_f7f1a377.webm',
} as const;

export const SITE_IMAGES = {
  heroBowl: '/src/assets/images/hero_yamyam_bowl_1798446675019.jpg',
  packShowcase: '/src/assets/images/noodle_pack_showcase_1798446675312.jpg',
  manufacturing: '/src/assets/images/manufacturing_craft_1798446674780.jpg',
  ingredients: '/src/assets/images/ingredients_flatlay_1798446675882.jpg',
  cookingPrep: '/src/assets/images/cooking_prep_scene_1798446676957.jpg',
} as const;

export const LOCALE_ORDER: Locale[] = ['ru', 'uz', 'en'];

export const SITE_DATA: Record<Locale, LocaleContent> = {
  ru: {
    langLabel: 'Русский',
    tagline: 'Настоящий восточный вкус',
    nav: {
      about: 'О продукте',
      process: 'Производство',
      composition: 'Содержание',
      cooking: 'Видео',
      contact: 'Контакты',
      cta: 'Связаться',
    },
    hero: {
      kicker: 'Oriental Food and Beverages · ISO 9001:2015',
      headline: 'Макаронные изделия «YAM YAM»',
      description:
        'Отличная новость для тех, кто любит готовить быстро и вкусно! Натуральная лапша быстрого приготовления для повседневных супов, лагмана и сытных восточных блюд.',
      primaryCta: 'Как приготовить',
      secondaryCta: 'Состав и БЖУ',
      imageAlt: 'Готовая миска золотистой лапши YAM YAM с болгарским перцем, перцем чили, томатами и зеленью',
      imageCaption: 'Классическая подача с овощами и зеленью · 10–15 мин до готовности',
    },
    pillars: [
      {
        number: '01',
        title: 'Натуральный продукт',
        description: 'Чистые макаронные изделия из натурального отборного сырья без лишних добавок.',
      },
      {
        number: '02',
        title: 'Быстрая готовка',
        description: 'Варите в кипящей подсоленной воде 10–15 минут, затем слейте воду и промойте холодной водой.',
      },
      {
        number: '03',
        title: 'Быстро и удобно',
        description: 'Универсальная основа для горячих супов, вторых блюд и быстрого семейного ужина.',
      },
    ],
    about: {
      kicker: 'О продукте',
      title: 'Чистые ингредиенты и стабильный восточный вкус',
      paragraphs: [
        'Попробуйте натуральную лапшу «YAM YAM», созданную из отборных ингредиентов. Лапша объединяет богатство азиатских кухонь и давно стала любимым блюдом миллионов людей — она легко готовится и мгновенно утоляет аппетит.',
        'Макаронные изделия «YAM YAM» производятся компанией «ORIENTAL FOOD AND BEVERAGES» OK из натурального сырья и специй в соответствии с национальным и международным стандартами качества ISO 9001:2015.',
      ],
      imageAlt: 'Сухие волнистые брикеты лапши YAM YAM рядом с красной упаковкой и свежими овощами',
      certTitle: 'Подтверждённая система менеджмента качества',
      certItems: [
        { code: 'O’z DSt ISO 9001:2015', scope: 'Национальный стандарт Республики Узбекистан' },
        { code: 'ISO 9001:2015', scope: 'Международный сертификат качества производства' },
      ],
    },
    story: {
      kicker: 'История и технология',
      title: 'Как создаётся привычный вкус «YAM YAM»',
      slides: [
        {
          id: 'brand',
          tabLabel: 'Лапша Yam Yam',
          title: 'Любимая марка в домах по всему Узбекистану',
          paragraphs: [
            'Лапша YAM YAM — один из самых узнаваемых и любимых продуктов в своей категории в Узбекистане. Она стала частью повседневного ритма, объединяя семью и друзей за общим столом.',
            'Каждая упаковка создаётся на основе проверенной технологии и качественного сырья, чтобы вкус и текстура оставались неизменными из раза в раз.',
          ],
          highlight: 'Регулярный контроль сырья и бережная сушка без обжаривания во фритюре.',
        },
        {
          id: 'production',
          tabLabel: 'Как производится',
          title: 'Домашний принцип лагмана в промышленном масштабе',
          paragraphs: [
            'Процесс начинается с замешивания теста из пшеничной муки, воды и ингредиентов в смесителе. Пальмовое масло добавляется при замесе для получения нужной текстуры, сенсорных свойств и стабильности продукта.',
            'Затем тесто прокатывают через систему валков до тонкого листа, аккуратно нарезают на ровные нити, придают фирменную волнистую форму, складывают в прямоугольные блоки, высушивают и герметично упаковывают.',
          ],
          highlight: 'В отличие от обжаренной лапши быстрого приготовления, изделия YAM YAM не жарятся в масле.',
        },
        {
          id: 'balance',
          tabLabel: 'Как часто есть',
          title: 'Лёгкое блюдо как часть сбалансированного рациона',
          paragraphs: [
            'Лапша YAM YAM — лёгкий и удобный вариант для вас и всей семьи, особенно в насыщенные будние дни, когда на готовку остаётся немного времени.',
            'В «Oriental Food and Beverages» мы придерживаемся простого принципа: все продукты хороши в меру — как часть разнообразного питания и активного образа жизни.',
          ],
          highlight: 'Отлично сочетается со свежими овощами, зеленью, бульоном и белковыми добавками.',
        },
      ],
      processTitle: 'Пять этапов производства',
      processSubtitle: 'Стабильная текстура и форма каждого брикета',
      processImageAlt: 'Производственная линия: тонкий лист золотистого пшеничного теста проходит через стальные валки и нарезается на нити лапши',
      steps: [
        { number: '01', title: 'Замес теста', detail: 'Мука, вода и компоненты соединяются в смесителе до однородной эластичной массы.' },
        { number: '02', title: 'Раскатка', detail: 'Тесто проходит серию гладких стальных цилиндров, образуя тонкий ровный пласт.' },
        { number: '03', title: 'Нарезка и волна', detail: 'Пласт нарезается на тонкие нити, которые приобретают характерную волнистую форму.' },
        { number: '04', title: 'Бережная сушка', detail: 'Нити складываются в прямоугольные блоки и высушиваются без жарки в масле.' },
        { number: '05', title: 'Герметичная упаковка', detail: 'Готовые блоки бережно запечатываются в пакеты и коробки для сохранения свежести.' },
      ],
    },
    nutrition: {
      kicker: 'Состав и пищевая ценность',
      title: 'Открытый состав без скрытых ингредиентов',
      ingredientsTitle: 'Состав',
      ingredientsNote: '6 компонентов классической рецептуры',
      ingredients: [
        { name: 'Мука пшеничная высшего и первого сорта', role: 'Основа теста' },
        { name: 'Соль', role: 'Баланс вкуса' },
        { name: 'Карбонат калия', role: 'Упругая текстура нитей' },
        { name: 'Гуаровая камедь', role: 'Природный стабилизатор' },
        { name: 'Сода пищевая', role: 'Мягкость при варке' },
        { name: 'Рибофлавин (Витамин B2)', role: 'Питательность и золотистый оттенок' },
      ],
      imageAlt: 'Раскладка натуральных ингредиентов на тёмном сланце: колосья пшеницы, мука, крупная соль, сухая волнистая лапша и витамин B2',
      valuesTitle: 'Пищевая ценность на 100 г сухого продукта',
      valuesSubtitle: 'Оригинальные данные производителя ofab.uz',
      metrics: [
        { key: 'protein', value: 9.7, unit: 'г', label: 'Белки' },
        { key: 'carbs', value: 68.3, unit: 'г', label: 'Углеводы' },
        { key: 'fat', value: 14.8, unit: 'г', label: 'Жиры' },
        { key: 'energy', value: 445, unit: 'ккал', label: 'Энергетическая ценность' },
      ],
      macroSplitLabel: 'Соотношение макронутриентов по массе',
      kcalShareNote: 'Расчёт доли массы: белки, углеводы и жиры (всего 92,8 г из 100 г сухого продукта)',
      viewFullPageCta: 'Открыть страницу содержания',
    },
    ingredientsPage: {
      kicker: 'Страница содержания · ofab.uz',
      title: 'Содержание и пищевая ценность',
      subtitle:
        'Полный перечень компонентов классической рецептуры лапши «YAM YAM» от «ORIENTAL FOOD AND BEVERAGES» OK и расчёт питательной ценности по массе сухого продукта.',
      backLabel: 'На главную',
      portionLabel: 'Расчёт на порцию сухого продукта',
      portions: [
        { grams: 100, label: '100 г' },
        { grams: 200, label: '200 г' },
        { grams: 500, label: '500 г' },
      ],
      nutritionTitle: 'Пищевая ценность',
      nutritionNote: 'Официальные показатели ofab.uz (на 100 г сухой лапши: 9,7 г белков, 68,3 г углеводов, 14,8 г жиров, 445 ккал)',
      originalFactsNote:
        'Примечание: на старой русской версии ofab.uz из-за ошибки автоперевода «Yog‘lar» было подписано как «Йод», а «Quvvat» — как «Прочность». Здесь указаны точные переводы: «Жиры» и «Энергетическая ценность».',
      videoCtaTitle: 'Официальный видеоролик «YAM YAM»',
      videoCtaBody: 'Посмотрите фирменный ролик бренда и воспользуйтесь таймером варки на 10–15 минут.',
      cards: [
        {
          id: 'flour',
          name: 'Мука пшеничная высшего и первого сорта',
          role: 'Основа теста',
          detail: 'Определяет плотность, вкус и золотистый вид готовой лапши. Используется отборное зерно без ГМО.',
          symbol: '01',
        },
        {
          id: 'salt',
          name: 'Соль',
          role: 'Баланс вкуса',
          detail: 'Раскрывает натуральный пшеничный вкус и помогает укрепить структуру теста при замесе.',
          symbol: '02',
        },
        {
          id: 'potassium',
          name: 'Карбонат калия',
          role: 'Упругая текстура',
          detail: 'Классический пищевой компонент азиатской лапши, придающий нитям фирменную эластичность и упругость.',
          symbol: '03',
        },
        {
          id: 'guar',
          name: 'Соединитель (гуаровая камедь)',
          role: 'Природный стабилизатор',
          detail: 'Растительный полисахарид из семян гуаровых бобов. Удерживает влагу и сохраняет форму лапши при варке.',
          symbol: '04',
        },
        {
          id: 'soda',
          name: 'Сода пищевая',
          role: 'Мягкость при варке',
          detail: 'Помогает лапше равномерно набухать в горячей воде и оставаться нежной без разваривания.',
          symbol: '05',
        },
        {
          id: 'riboflavin',
          name: 'Витамин B2 (рибофлавин)',
          role: 'Питательность и оттенок',
          detail: 'Водорастворимый витамин, придающий нитям аппетитный золотистый цвет и дополнительную пищевую ценность.',
          symbol: 'B₂',
        },
      ],
    },
    cooking: {
      kicker: 'Видео и способ приготовления',
      title: 'Вкусный ужин за 10–15 минут',
      description:
        'Лапша YAM YAM — одно из самых популярных блюд в Узбекистане. В будние дни не всегда хватает времени на долгую готовку, поэтому у вас под рукой быстрый и по-домашнему вкусный вариант. Попробуйте!',
      imageAlt: 'Золотистая волнистая лапша поднимается палочками из кастрюли с кипящей водой',
      videoTitle: 'Фирменный видеоролик «YAM YAM»',
      videoCaption: 'Официальный ролик · «YAM YAM — Haqiqiy sharqona ta’m»',
      timerTitle: 'Таймер варки',
      timerSubtitle: 'Выберите желаемую степень готовности',
      presets: [
        { id: 'aldente', label: '10 мин', minutes: 10, texture: 'Упругая (аль денте)' },
        { id: 'classic', label: '12 мин', minutes: 12, texture: 'Классическая' },
        { id: 'tender', label: '15 мин', minutes: 15, texture: 'Мягкая' },
      ],
      startLabel: 'Запустить',
      pauseLabel: 'Пауза',
      resetLabel: 'Сбросить',
      doneTitle: 'Готово — пора сливать воду',
      doneDetail: 'Откиньте лапшу на дуршлаг и тщательно промойте холодной водой.',
      steps: [
        { number: '01', title: 'Подготовьте воду', detail: 'Вскипятите достаточное количество воды и слегка подсолите её.' },
        { number: '02', title: 'Варите 10–15 минут', detail: 'Опустите брикеты лапши YAM YAM и варите до нужной мягкости.' },
        { number: '03', title: 'Промойте и подавайте', detail: 'Слейте воду, промойте холодной водой и добавьте любимый бульон, соус или овощи.' },
      ],
    },
    contact: {
      kicker: 'Контакты',
      title: 'Свяжитесь с производителем',
      subtitle: 'По вопросам оптовых поставок, дистрибуции и качества продукции напишите или позвоните напрямую.',
      companyName: '“ORIENTAL FOOD AND BEVERAGES” OK',
      addressLabel: 'Адрес производства',
      address: 'Ташкентская область, Ташкентский район, улица Сарке, дом 123',
      phoneLabel: 'Телефон',
      phone: '+998 (95) 198-49-49',
      phoneHref: 'tel:+998951984949',
      emailLabel: 'Электронная почта',
      email: 'info@ofab.uz',
      websiteLabel: 'Официальный сайт',
      website: 'www.ofab.uz',
      formTitle: 'Отправить сообщение',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например, Алишер',
      phoneInputLabel: 'Телефон',
      phonePlaceholder: '+998 (__) ___-__-__',
      messageLabel: 'Сообщение',
      messagePlaceholder: 'Опишите ваш вопрос или предложение...',
      submitLabel: 'Отправить сообщение',
      successTitle: 'Сообщение сохранено',
      successBody: 'Спасибо! Заявка зафиксирована на этом устройстве. Для срочной связи позвоните по номеру +998 (95) 198-49-49 или напишите на info@ofab.uz.',
      sendAnotherLabel: 'Написать ещё одно',
      savedHistoryTitle: 'Отправленные обращения',
      clearHistoryLabel: 'Очистить',
      errors: {
        nameRequired: 'Укажите ваше имя (не менее 2 символов).',
        phoneInvalid: 'Введите корректный номер телефона (минимум 7 цифр).',
        messageRequired: 'Напишите текст сообщения (минимум 5 символов).',
      },
    },
    footer: {
      copyright: '© 2018–2026 “ORIENTAL FOOD AND BEVERAGES” OK. Все права защищены.',
      originalNote: 'Данные на основе официального сайта ofab.uz',
    },
  },
  uz: {
    langLabel: "O'zbek",
    tagline: "Haqiqiy sharqona ta'm",
    nav: {
      about: 'Mahsulot',
      process: 'Ishlab chiqarish',
      composition: 'Tarkibi',
      cooking: 'Video',
      contact: 'Aloqa',
      cta: 'Bog‘lanish',
    },
    hero: {
      kicker: 'Oriental Food and Beverages · ISO 9001:2015',
      headline: '“YAM YAM” makaron mahsulotlari',
      description:
        'Tez pishadigan va mazali taomlar tayyorlashni xush ko’radiganlar uchun ajoyib yangilik! Suyuq va quyuq taomlar uchun tabiiy lapsha mahsulotlari.',
      primaryCta: 'Tayyorlash usuli',
      secondaryCta: 'Tarkibi va qiymati',
      imageAlt: 'Sabzavotlar va ko‘katlar bilan tayyorlangan YAM YAM lapsha taomi',
      imageCaption: 'Sabzavot va ko‘katlar bilan · 10–15 daqiqada tayyor',
    },
    pillars: [
      {
        number: '01',
        title: 'Tabiiy mahsulot',
        description: 'Tabiiy xom ashyodan tayyorlangan sof makaron mahsulotlari.',
      },
      {
        number: '02',
        title: 'Tez pishar taom',
        description: 'Mahsulot 10–15 daqiqa mobaynida biroz tuzli suvda qaynatiladi. Pishgach sovuq suvda yaxshilab chayib olinadi.',
      },
      {
        number: '03',
        title: 'Oson va qulay',
        description: 'Undan tezda tayyor bo’ladigan suyuq va quyuq taomlar tayyorlashda foydalanishingiz mumkin.',
      },
    ],
    about: {
      kicker: 'Mahsulot haqida',
      title: 'Sof ingrediyentlar va ishonchli sifat',
      paragraphs: [
        'Tabiiy va sof ingrediyentlardan ishlab chiqilgan “YAM YAM” mahsulotini tatib ko’ring. Lapsha mahsuloti turli xil Osiyo oshxonalarini birlashtirib, mashhur taomlar tayyorlashda ommabop va yordamchi mahsulot hisoblanadi.',
        '“YAM YAM” makaroni tabiiy toza ziravorlar hamda xom ashyolardan tayyorlangan bo’lib, “Oriental Food and Beverages” OK tomonidan mahalliy O’z DSt ISO 9001:2015 hamda xalqaro ISO 9001:2015 sertifikatlari asosida ishlab chiqariladi.',
      ],
      imageAlt: 'Qizil qadoq va yangi sabzavotlar yonidagi quruq YAM YAM lapsha bloklari',
      certTitle: 'Sertifikatlangan sifat nazorati tizimi',
      certItems: [
        { code: 'O’z DSt ISO 9001:2015', scope: 'O’zbekiston Respublikasi milliy standarti' },
        { code: 'ISO 9001:2015', scope: 'Xalqaro ishlab chiqarish sifati sertifikati' },
      ],
    },
    story: {
      kicker: 'Tarix va jarayon',
      title: 'YAM YAM mahsulotlari qanday yaratiladi',
      slides: [
        {
          id: 'brand',
          tabLabel: 'Yam Yam mahsulotlari',
          title: 'O’zbekistondagi sevimli oziq-ovqat brendi',
          paragraphs: [
            'YAM YAM mahsulotlari — hayot tarzimizga joylashib ulgurgan va O’zbekiston bozorida keng tarqalgan eng sevimli oziq-ovqat mahsulotlaridan biridir. U millionlab insonlarni birlashtirib, sevimli taomga aylangan.',
            'Iste’molchilar ishonchini qozonish maqsadida eng sof va sifatli mahsulotlar yordamida o’ziga xos lapsha tayyorlash uslubi orqali ishlab chiqarilmoqda.',
          ],
          highlight: 'Yog’da qovurilmagan, kam yog’li va sog’lom quritish texnologiyasi.',
        },
        {
          id: 'production',
          tabLabel: 'Ishlab chiqarilishi',
          title: 'Uyda tayyorlangan lag’mon uslubi — zamonaviy miqyosda',
          paragraphs: [
            'Tayyorlash mikserda un, suv va boshqa tarkibiy qismlarni aralashtirish bilan xamir qorishdan boshlanadi. Palma yog’i xamirga kerakli ta’m xususiyatlari va barqarorlikni berish uchun ishlatiladi.',
            'So’ngra xamir nozik qatlam hosil qilish uchun bir qator silindrlardan o’tadi, to’lqinsimon ko’rinishga keltiriladi, to’rtburchak shaklda kesiladi, quritiladi va maxsus paket yoki qutilarga qadoqlanadi.',
          ],
          highlight: 'Tez tayyor bo’ladigan boshqa ugralardan farqli o’laroq, bizning lapshalarimiz yog’da qovurilmaydi.',
        },
        {
          id: 'balance',
          tabLabel: 'Iste’mol me’yori',
          title: 'Faol va muvozanatli turmush tarzi uchun yengil taom',
          paragraphs: [
            'Sizga sevimli bo’lgan YAM YAM mahsuloti butun oilangiz uchun yengil va qulay ozuqa hisoblanadi. Undan me’yorida foydalanish mazali taomlanishning bir qismidir.',
            '“Oriental Food and Beverages”da biz barcha oziq-ovqatlarni me’yorda iste’mol qilishni faol turmush tarzining muhim qismi deb bilamiz.',
          ],
          highlight: 'Yangi sabzavotlar, ko’katlar va issiq sho’rvalar bilan ajoyib uyg’unlik.',
        },
      ],
      processTitle: 'Besh bosqichli ishlab chiqarish',
      processSubtitle: 'Har bir qadoqda bir xil sifat va ta’m',
      processImageAlt: 'Zamonaviy zavodda yupqa bug’doy xamiri silindrlardan o’tib lapsha iplariga kesilmoqda',
      steps: [
        { number: '01', title: 'Xamir qorish', detail: 'Un, suv va qo’shimchalar mikserda bir xil holatga keltiriladi.' },
        { number: '02', title: 'Yupqa yoyish', detail: 'Xamir bir qator po’lat silindrlardan o’tib yupqa qatlamga aylanadi.' },
        { number: '03', title: 'Kesish va shakl', detail: 'Qatlam ingichka to’lqinsimon ugra iplariga kesiladi.' },
        { number: '04', title: 'Quritish', detail: 'To’rtburchak bloklar yog’da qovurilmasdan ehtiyotkorlik bilan quritiladi.' },
        { number: '05', title: 'Qadoqlash', detail: 'Tayyor mahsulot sofligini saqlash uchun paket va qutilarga joylanadi.' },
      ],
    },
    nutrition: {
      kicker: 'Tarkibi va ozuqaviy qiymati',
      title: 'Shaffof va tabiiy tarkib',
      ingredientsTitle: 'Tarkibi',
      ingredientsNote: 'Asosiy 6 ta komponent',
      ingredients: [
        { name: 'Oliy va birinchi navli bug’doy uni', role: 'Asosiy xom ashyo' },
        { name: 'Tuz', role: 'Ta’m muvozanati' },
        { name: 'Kaliy karbonat', role: 'Ugra elastikligi' },
        { name: 'Guargum', role: 'Tabiiy stabilizator' },
        { name: 'Osh sodasi', role: 'Pishishdagi yumshoqlik' },
        { name: 'Riboflavin (Vitamin B2)', role: 'Ozuqaviy rang va vitamin' },
      ],
      imageAlt: 'Qora tosh ustida bug’doy boshoqlari, un, tuz, quruq lapsha va vitamin B2',
      valuesTitle: '100 g quruq mahsulotning ozuqaviy qiymati',
      valuesSubtitle: 'ofab.uz rasmiy ma’lumotlari',
      metrics: [
        { key: 'protein', value: 9.7, unit: 'g', label: 'Oqsillar' },
        { key: 'carbs', value: 68.3, unit: 'g', label: 'Uglevodlar' },
        { key: 'fat', value: 14.8, unit: 'g', label: 'Yog‘lar' },
        { key: 'energy', value: 445, unit: 'kkal', label: 'Quvvat' },
      ],
      macroSplitLabel: 'Ozuqaviy moddalar nisbati',
      kcalShareNote: '100 g quruq mahsulotdagi oqsil, uglevod va yog’ ulushi (jami 92,8 g)',
      viewFullPageCta: 'Tarkibi sahifasini ochish',
    },
    ingredientsPage: {
      kicker: 'Tarkibi sahifasi · ofab.uz',
      title: 'Tarkibi va ozuqaviy qiymati',
      subtitle:
        '“ORIENTAL FOOD AND BEVERAGES” OK ishlab chiqargan “YAM YAM” lapshasining to‘liq 6 ta komponenti va quruq mahsulot vazniga ko‘ra ozuqaviy qiymati hisobi.',
      backLabel: 'Bosh sahifaga',
      portionLabel: 'Quruq mahsulot miqdori bo‘yicha hisob',
      portions: [
        { grams: 100, label: '100 g' },
        { grams: 200, label: '200 g' },
        { grams: 500, label: '500 g' },
      ],
      nutritionTitle: 'Ozuqaviy qiymati',
      nutritionNote: 'ofab.uz rasmiy ma’lumotlari (100 g quruq lapshada: 9,7 g oqsil, 68,3 g uglevod, 14,8 g yog‘, 445 kkal)',
      originalFactsNote:
        'Eslatma: saytning o‘zbekcha asl nusxasida 14,8 g — “Yog‘lar”, 445 kkal — “Quvvat” sifatida aniq ko‘rsatilgan.',
      videoCtaTitle: '“YAM YAM” rasmiy videoroligi',
      videoCtaBody: 'Brend videoroligini tomosha qiling va 10–15 daqiqalik pishirish taymeridan foydalaning.',
      cards: [
        {
          id: 'flour',
          name: 'Oliy va birinchi navli bug’doy uni',
          role: 'Asosiy xom ashyo',
          detail: 'Tayyor lapshaning zichligi, ta’mi va oltinrang ko‘rinishini belgilaydi. GMO siz bug‘doy unidan tayyorlanadi.',
          symbol: '01',
        },
        {
          id: 'salt',
          name: 'Tuz',
          role: 'Ta’m muvozanati',
          detail: 'Bug‘doyning tabiiy ta’mini ochib beradi va xamir tuzilishini mustahkamlaydi.',
          symbol: '02',
        },
        {
          id: 'potassium',
          name: 'Kaliy karbonat',
          role: 'Ugra elastikligi',
          detail: 'Osiyo lapshasi uchun an’anaviy tarkibiy qism bo‘lib, iplarga elastiklik va shakl barqarorligini beradi.',
          symbol: '03',
        },
        {
          id: 'guar',
          name: 'Guargum (biriktiruvchi)',
          role: 'Tabiiy stabilizator',
          detail: 'Guar dukkaklaridan olinadigan tabiiy komponent. Qaynatishda namlikni ushlab, shaklini saqlaydi.',
          symbol: '04',
        },
        {
          id: 'soda',
          name: 'Osh sodasi',
          role: 'Pishishdagi yumshoqlik',
          detail: 'Lapshaning issiq suvda bir tekis pishib yumshashiga yordam beradi.',
          symbol: '05',
        },
        {
          id: 'riboflavin',
          name: 'Riboflavin (Vitamin B2)',
          role: 'Ozuqaviy rang va vitamin',
          detail: 'Lapshaga chiroyli oltinrang tus va qo‘shimcha ozuqaviy foyda beruvchi vitamin.',
          symbol: 'B₂',
        },
      ],
    },
    cooking: {
      kicker: 'Video va tayyorlash usuli',
      title: '10–15 daqiqada tayyor mazali taom',
      description:
        'YAM YAM lapshalari — O’zbekistondagi mashhur taomlardan biri. Ish kunlari hamma ham taom tayyorlashga ko’p vaqt sarflay olmaydi, shuning uchun sizga tez va mazali tanlovni taklif etamiz. Tatib ko’ring!',
      imageAlt: 'Qaynayotgan suvdan yog’och tayoqchalar bilan ko’tarilayotgan YAM YAM lapshasi',
      videoTitle: '“YAM YAM” rasmiy videoroligi',
      videoCaption: 'Rasmiy rolik · «YAM YAM — Haqiqiy sharqona ta’m»',
      timerTitle: 'Pishirish taymeri',
      timerSubtitle: 'O’zingizga yoqqan yumshoqlikni tanlang',
      presets: [
        { id: 'aldente', label: '10 daq', minutes: 10, texture: 'Yig’iqroq (al dente)' },
        { id: 'classic', label: '12 daq', minutes: 12, texture: 'Klassik' },
        { id: 'tender', label: '15 daq', minutes: 15, texture: 'Yumshoq' },
      ],
      startLabel: 'Boshlash',
      pauseLabel: 'To’xtatish',
      resetLabel: 'Qayta o’rnatish',
      doneTitle: 'Tayyor — suvni to’king',
      doneDetail: 'Pishgach sovuq suvda yaxshilab chayib oling.',
      steps: [
        { number: '01', title: 'Suvni qaynating', detail: 'Yetarli miqdorda suvni qaynatib, biroz tuz soling.' },
        { number: '02', title: '10–15 daqiqa qaynating', detail: 'YAM YAM lapshasini solib, kerakli yumshoqlikka yetguncha pishiring.' },
        { number: '03', title: 'Chaying va torting', detail: 'Sovuq suvda chayib, suyuq yoki quyuq taomlarga qo’shing.' },
      ],
    },
    contact: {
      kicker: 'Kontakt',
      title: 'Ishlab chiqaruvchi bilan bog’laning',
      subtitle: 'Hamkorlik, ulgurji savdo va mahsulot sifati bo’yicha savollaringizni yuboring.',
      companyName: '“ORIENTAL FOOD AND BEVERAGES” OK',
      addressLabel: 'Manzil',
      address: 'Toshkent viloyati, Zangiota tumani, Sarke ko’chasi, 123-uy',
      phoneLabel: 'Telefon',
      phone: '+998 (95) 198-49-49',
      phoneHref: 'tel:+998951984949',
      emailLabel: 'Elektron pochta',
      email: 'info@ofab.uz',
      websiteLabel: 'Rasmiy sayt',
      website: 'www.ofab.uz',
      formTitle: 'Xabar yuborish',
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Masalan, Sardor',
      phoneInputLabel: 'Telefon',
      phonePlaceholder: '+998 (__) ___-__-__',
      messageLabel: 'Xabaringiz',
      messagePlaceholder: 'Savolingiz yoki taklifingizni yozing...',
      submitLabel: 'Jo’natish',
      successTitle: 'Xabaringiz saqlandi',
      successBody: 'Rahmat! Murojaat ushbu qurilmada saqlandi. Tezkor aloqa uchun +998 (95) 198-49-49 raqamiga qo’ng’iroq qiling yoki info@ofab.uz manziliga yozing.',
      sendAnotherLabel: 'Yana xabar yozish',
      savedHistoryTitle: 'Yuborilgan murojaatlar',
      clearHistoryLabel: 'Tozalash',
      errors: {
        nameRequired: 'Ismingizni kiriting (kamida 2 ta belgi).',
        phoneInvalid: 'To’g’ri telefon raqamini kiriting (kamida 7 ta raqam).',
        messageRequired: 'Xabar matnini kiriting (kamida 5 ta belgi).',
      },
    },
    footer: {
      copyright: '© 2018–2026 “ORIENTAL FOOD AND BEVERAGES” OK. Barcha huquqlar himoyalangan.',
      originalNote: 'ofab.uz rasmiy sayti ma’lumotlari asosida',
    },
  },
  en: {
    langLabel: 'English',
    tagline: 'Real Oriental Taste',
    nav: {
      about: 'About',
      process: 'Process',
      composition: 'Contents',
      cooking: 'Video',
      contact: 'Contact',
      cta: 'Get in Touch',
    },
    hero: {
      kicker: 'Oriental Food and Beverages · ISO 9001:2015',
      headline: '“YAM YAM” Noodle Products',
      description:
        'Great news for those who enjoy cooking fast and delicious meals. Natural quick-cooking wheat noodles made for soups, lagman, and everyday family dishes.',
      primaryCta: 'How to Cook',
      secondaryCta: 'Nutrition Facts',
      imageAlt: 'Freshly prepared bowl of golden YAM YAM noodles with bell pepper, chili, tomatoes, and herbs',
      imageCaption: 'Classic vegetable & herb bowl · Ready in 10–15 minutes',
    },
    pillars: [
      {
        number: '01',
        title: 'Natural product',
        description: 'Pure pasta products crafted from natural, carefully selected raw ingredients.',
      },
      {
        number: '02',
        title: 'Quick cooking',
        description: 'Boil in lightly salted boiling water for 10–15 minutes, then drain and rinse with cold water.',
      },
      {
        number: '03',
        title: 'Easy prep',
        description: 'A versatile staple for soups, stir-fries, and quick everyday homemade meals.',
      },
    ],
    about: {
      kicker: 'About the Product',
      title: 'Clean ingredients and dependable everyday taste',
      paragraphs: [
        'Experience the goodness of YAM YAM natural noodles made from carefully sourced ingredients. Noodles bring together a wide variety of Asian cuisines — easy to cook and an instant remedy for appetite.',
        'YAM YAM pasta products are manufactured with natural spices and ingredients by Oriental Food and Beverages FC under local O’z DSt ISO 9001:2015 and international ISO 9001:2015 certifications.',
      ],
      imageAlt: 'Two dry rectangular golden wavy noodle blocks beside a matte red pouch and fresh vegetables',
      certTitle: 'Certified quality management system',
      certItems: [
        { code: 'O’z DSt ISO 9001:2015', scope: 'National Standard of the Republic of Uzbekistan' },
        { code: 'ISO 9001:2015', scope: 'International Quality Management Certification' },
      ],
    },
    story: {
      kicker: 'Story & Craft',
      title: 'How YAM YAM noodles are made',
      slides: [
        {
          id: 'brand',
          tabLabel: 'Yam Yam Noodles',
          title: 'A household favorite across Uzbekistan',
          paragraphs: [
            'YAM YAM Noodles is one of the most widely recognized and loved food brands in Uzbekistan, bringing people together and becoming part of everyday family meals.',
            'Crafted from quality ingredients using consistent noodle-making technology, YAM YAM delivers the same dependable taste and texture every single time.',
          ],
          highlight: 'Non-fried, low-fat air-dried noodle blocks for lighter everyday cooking.',
        },
        {
          id: 'production',
          tabLabel: 'How It’s Made',
          title: 'Home-style noodle craft at industrial scale',
          paragraphs: [
            'Preparation begins by mixing wheat flour, water, and supporting ingredients into a dough. Palm oil is used during dough preparation to deliver desirable sensory characteristics and product stability.',
            'The dough then passes through a series of rollers into a thin sheet, is cut into fine strands, waved, folded into rectangular blocks, gently dried, and sealed in protective packs.',
          ],
          highlight: 'Unlike fried instant noodles, YAM YAM noodle blocks are dried rather than deep-fried.',
        },
        {
          id: 'balance',
          tabLabel: 'Balanced Diet',
          title: 'A light meal for active households',
          paragraphs: [
            'Your favorite YAM YAM Noodles make a light, convenient meal for the whole family, especially on busy weekdays.',
            'At Oriental Food and Beverages, we believe all foods should be enjoyed in moderation as part of a varied, balanced diet and an active lifestyle.',
          ],
          highlight: 'Pair with fresh vegetables, leafy herbs, savory broth, or lean protein.',
        },
      ],
      processTitle: 'Five production stages',
      processSubtitle: 'Consistent texture from dough to sealed pack',
      processImageAlt: 'Modern noodle production line with golden wheat dough sheets passing through stainless steel rollers',
      steps: [
        { number: '01', title: 'Dough mixing', detail: 'Wheat flour, water, and ingredients are blended into smooth, elastic dough.' },
        { number: '02', title: 'Precision rolling', detail: 'Dough passes through steel rollers to create a uniform thin sheet.' },
        { number: '03', title: 'Cutting & waving', detail: 'The sheet is cut into fine strands and shaped into characteristic waves.' },
        { number: '04', title: 'Gentle drying', detail: 'Folded rectangular blocks are dried without deep-frying in oil.' },
        { number: '05', title: 'Sealed packaging', detail: 'Finished blocks are sealed into protective bags and boxes for freshness.' },
      ],
    },
    nutrition: {
      kicker: 'Composition & Nutrition',
      title: 'Transparent six-ingredient recipe',
      ingredientsTitle: 'Ingredients',
      ingredientsNote: 'Classic 6-component formulation',
      ingredients: [
        { name: 'High and first grade wheat flour', role: 'Primary dough base' },
        { name: 'Salt', role: 'Flavor balance' },
        { name: 'Potassium carbonate', role: 'Springy noodle bite' },
        { name: 'Guar gum', role: 'Natural stabilizer' },
        { name: 'Sodium carbonate', role: 'Tender cooking texture' },
        { name: 'Riboflavin (Vitamin B2)', role: 'Nutrient & golden hue' },
      ],
      imageAlt: 'Overhead flatlay of wheat stalks, flour, sea salt, dried wavy noodles, and riboflavin on dark slate',
      valuesTitle: 'Nutritional value per 100g dry product',
      valuesSubtitle: 'Source data from ofab.uz',
      metrics: [
        { key: 'protein', value: 9.7, unit: 'g', label: 'Proteins' },
        { key: 'carbs', value: 68.3, unit: 'g', label: 'Carbohydrates' },
        { key: 'fat', value: 14.8, unit: 'g', label: 'Fats' },
        { key: 'energy', value: 445, unit: 'kcal', label: 'Energy value' },
      ],
      macroSplitLabel: 'Macronutrient share by weight',
      kcalShareNote: 'Share of proteins, carbohydrates, and fats (92.8 g total per 100 g dry product)',
      viewFullPageCta: 'Open full contents page',
    },
    ingredientsPage: {
      kicker: 'Contents Page · ofab.uz',
      title: 'Ingredients & Nutrition Facts',
      subtitle:
        'Complete six-component classic recipe for YAM YAM noodles by Oriental Food and Beverages FC, with interactive dry-weight portion scaling.',
      backLabel: 'Back to home',
      portionLabel: 'Calculate for dry portion weight',
      portions: [
        { grams: 100, label: '100 g' },
        { grams: 200, label: '200 g' },
        { grams: 500, label: '500 g' },
      ],
      nutritionTitle: 'Nutritional value',
      nutritionNote: 'Source facts from ofab.uz (per 100 g dry noodles: 9.7 g protein, 68.3 g carbs, 14.8 g fat, 445 kcal)',
      originalFactsNote:
        'Note: The original Uzbek page correctly lists 14.8 g as Fats (“Yog‘lar”) and 445 kcal as Energy (“Quvvat”); auto-translated RU/EN pages mislabeled them as Iodine/Strength.',
      videoCtaTitle: 'Official YAM YAM commercial',
      videoCtaBody: 'Watch the animated brand video and use the built-in 10–15 minute boil timer.',
      cards: [
        {
          id: 'flour',
          name: 'High & first grade wheat flour',
          role: 'Primary dough base',
          detail: 'Provides body, flavor, and the signature golden bite. Crafted from selected non-GMO wheat flour.',
          symbol: '01',
        },
        {
          id: 'salt',
          name: 'Salt',
          role: 'Flavor balance',
          detail: 'Enhances natural wheat notes while strengthening dough structure during rolling.',
          symbol: '02',
        },
        {
          id: 'potassium',
          name: 'Potassium carbonate',
          role: 'Springy texture',
          detail: 'Traditional alkaline noodle ingredient giving strands their springy chew and shape integrity.',
          symbol: '03',
        },
        {
          id: 'guar',
          name: 'Guar gum (binder)',
          role: 'Natural stabilizer',
          detail: 'Plant-derived stabilizer from guar beans that retains moisture and keeps strands firm while boiling.',
          symbol: '04',
        },
        {
          id: 'soda',
          name: 'Sodium carbonate',
          role: 'Tender cooking',
          detail: 'Helps noodles hydrate evenly in boiling water without turning mushy.',
          symbol: '05',
        },
        {
          id: 'riboflavin',
          name: 'Riboflavin (Vitamin B2)',
          role: 'Nutrient & golden hue',
          detail: 'Essential B vitamin contributing both nutritional value and a warm golden appearance.',
          symbol: 'B₂',
        },
      ],
    },
    cooking: {
      kicker: 'Video & Preparation',
      title: 'Ready on the table in 10–15 minutes',
      description:
        'YAM YAM noodles are one of the most popular quick dishes in Uzbekistan. On busy weekdays when time is short, enjoy a fast, satisfying homemade option.',
      imageAlt: 'Golden wavy wheat noodles lifted with walnut chopsticks from a simmering saucepan',
      videoTitle: 'Official YAM YAM commercial',
      videoCaption: 'Official video · “YAM YAM — Haqiqiy sharqona ta’m”',
      timerTitle: 'Boil timer',
      timerSubtitle: 'Select your preferred texture',
      presets: [
        { id: 'aldente', label: '10 min', minutes: 10, texture: 'Firm (al dente)' },
        { id: 'classic', label: '12 min', minutes: 12, texture: 'Classic' },
        { id: 'tender', label: '15 min', minutes: 15, texture: 'Tender' },
      ],
      startLabel: 'Start',
      pauseLabel: 'Pause',
      resetLabel: 'Reset',
      doneTitle: 'Done — time to drain',
      doneDetail: 'Drain thoroughly and rinse under cold running water.',
      steps: [
        { number: '01', title: 'Bring salted water to a boil', detail: 'Use a generous pot of water seasoned lightly with salt.' },
        { number: '02', title: 'Simmer 10–15 minutes', detail: 'Add YAM YAM noodle blocks and cook until your preferred texture.' },
        { number: '03', title: 'Rinse & serve', detail: 'Drain, rinse with cold water, and finish with broth, sauce, or fresh vegetables.' },
      ],
    },
    contact: {
      kicker: 'Contact',
      title: 'Reach the manufacturer',
      subtitle: 'For wholesale distribution, partnerships, or product inquiries, call or send a message below.',
      companyName: '“ORIENTAL FOOD AND BEVERAGES” FC',
      addressLabel: 'Production address',
      address: '123, Sarke street, Tashkent district, Tashkent region, Uzbekistan',
      phoneLabel: 'Phone',
      phone: '+998 (95) 198-49-49',
      phoneHref: 'tel:+998951984949',
      emailLabel: 'Email',
      email: 'info@ofab.uz',
      websiteLabel: 'Website',
      website: 'www.ofab.uz',
      formTitle: 'Send a message',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. Aziz',
      phoneInputLabel: 'Phone',
      phonePlaceholder: '+998 (__) ___-__-__',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your question or inquiry...',
      submitLabel: 'Send message',
      successTitle: 'Message saved',
      successBody: 'Thank you. Your inquiry has been saved on this device. For immediate assistance, call +998 (95) 198-49-49 or email info@ofab.uz.',
      sendAnotherLabel: 'Send another message',
      savedHistoryTitle: 'Recent inquiries',
      clearHistoryLabel: 'Clear',
      errors: {
        nameRequired: 'Please enter your name (at least 2 characters).',
        phoneInvalid: 'Please enter a valid phone number (at least 7 digits).',
        messageRequired: 'Please write a short message (at least 5 characters).',
      },
    },
    footer: {
      copyright: '© 2018–2026 “ORIENTAL FOOD AND BEVERAGES” FC. All rights reserved.',
      originalNote: 'Content sourced from official site ofab.uz',
    },
  },
};
