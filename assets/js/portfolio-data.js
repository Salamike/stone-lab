/* Shared data for the bespoke stone workshop landing templates.
 * All names, prices, and technical numbers in pricing examples are illustrative
 * placeholders to be confirmed with the master before publishing.
 */

window.PORTFOLIO_CATEGORIES = [
  { id: 'all', label: 'Все работы' },
  { id: 'modern', label: 'Современные камины' },
  { id: 'classic', label: 'Классические камины' },
  { id: 'wood', label: 'Кантри камины' },
  { id: 'onyx', label: 'Изделия с подсветкой' },
  { id: 'interior', label: 'Столешницы и ванные' },
  { id: 'outdoor', label: 'Подоконники и прочие изделия' }
];

window.PORTFOLIO_ITEMS = [
  {
    id: 'classic-varshava',
    title: 'Классический портал Варшава',
    category: 'classic',
    material: 'Мрамор (Крема Нова)',
    details: 'Горизонтальные каннелюры на фризе, тройные вертикальные каннелюры на колоннах, биотопливный очаг',
    img: 'assets/img/varshava-finished.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'nero-monolith',
    title: 'Пристенный камин (высота 3м)',
    category: 'modern',
    material: 'Мрамор (Неро Марквина)',
    details: 'Дровяная топка с панорамным стеклом на кирпичном основании, два Г-образных столбика и полые П-образные ярусы короба в потолок',
    img: 'assets/img/hero-nero-monolith.jpg',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'onyx-tv-fire',
    title: 'Конструкция с нишами под биокамин и ТВ',
    category: 'modern',
    material: 'Оникс медовый (Тайгер)',
    details: 'Встроенный биокамин, единая раскладка рисунка слэба',
    img: 'assets/img/hero-onyx-fire.jpg',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'modern-hanging-white',
    title: 'Подвесной линейный биокамин',
    category: 'modern',
    material: 'Белый мрамор и чёрный мрамор (Неро Марквина)',
    details: 'Подвесная конструкция с открытой линией огня и контрастной задней стенкой',
    img: 'assets/img/modern-hanging-white.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'country-stair-fire',
    title: 'Пристенный дровяной камин с дровницей',
    category: 'wood',
    material: 'Мрамор (Бидасар Браун) и колотый мрамор (Юрский)',
    details: 'Полка под лестницей, живая топка, нижнее хранение дров',
    img: 'assets/img/hero-country-fire.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'onyx-bookmatch-lit',
    title: 'Подсвеченное панно bookmatch (бабочка)',
    category: 'onyx',
    material: 'Натуральный оникс',
    details: 'Зеркальная стыковка четырех плит, равномерная LED-подсветка',
    img: 'assets/img/hero-onyx-lit.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'onyx-bio-lit',
    title: 'Биокамин с подсвеченным ониксом',
    category: 'onyx',
    material: 'Натуральный оникс с LED-подсветкой',
    details: 'Двухъярусный портал с тёплой подсветкой слэбов и встроенной биогорелкой',
    img: 'assets/img/onyx-bio-lit.jpg',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'onyx-shelf-lit',
    title: 'Полка с подсветкой из бежевого оникса',
    category: 'onyx',
    material: 'Бежевый оникс с LED-подсветкой',
    details: 'Сквозная подсвеченная ниша-полка из натурального полупрозрачного оникса с запилом торцов под 45°',
    img: 'assets/img/onyx-shelf-lit.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'onyx-vertical-panel',
    title: 'Вертикальное световое панно',
    category: 'onyx',
    material: 'Медовый оникс с LED-подсветкой',
    details: 'Полноростовое настенное панно с равномерной подсветкой и запилом торцов под 45°',
    img: 'assets/img/onyx-vertical-panel.jpg',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'classic-carved-basket',
    title: 'Классический портал с резьбой',
    category: 'classic',
    material: 'Белый мрамор (Калаката)',
    details: 'Каннелюры, резные волюты и розетки, чугунная корзина',
    img: 'assets/img/classic-carved-basket.jpg',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'modern-striped-wood',
    title: 'Монолит из полосатого камня',
    category: 'modern',
    material: 'Оникс (Велутто), гранит (Абсолют Блэк)',
    details: 'Открытая топка, боковые ниши с дровницами',
    img: 'assets/img/modern-striped-wood.jpg',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'modern-nero-brass',
    title: 'Биокамин',
    category: 'modern',
    material: 'Мрамор (Неро Марквина) и латунная рамка',
    details: 'Низкий силуэт под интерьер с панорамным остеклением',
    img: 'assets/img/modern-nero-brass.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'kitchen-patagonia-island',
    title: 'Кухонная столешница, фартук и остров',
    category: 'interior',
    material: 'Натуральный кварцит / гранит Patagonia',
    details: 'Цельный перегиб острова, подстольная мойка',
    img: 'assets/img/kitchen-patagonia-island.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'bath-travertine-vanity',
    title: 'Монолитная тумба-раковина с полками',
    category: 'interior',
    material: 'Натуральный травертин',
    details: 'Интегрированная чаша и боковые открытые полки из цельного камня',
    img: 'assets/img/bath-travertine-vanity.jpg',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'kitchen-dark-peninsula',
    title: 'Кухонная столешница с барным перегибом и фартуком',
    category: 'interior',
    material: 'Тёмный мрамор с золотистыми прожилками',
    details: 'Угловая столешница, фартук и боковой перегиб барной стойки из одного камня',
    img: 'assets/img/kitchen-dark-peninsula.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-two-tone-electro',
    title: 'Двухцветный классический портал',
    category: 'classic',
    material: 'Комбинация коричневого и белого мрамора',
    details: 'Консольные пилястры, светлый фриз и встраиваемый электроочаг',
    img: 'assets/img/classic-two-tone-electro.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'classic-griffins',
    title: 'Двухъярусный камин с колоннами',
    category: 'classic',
    material: 'Светлый мрамор (Крема Марфил) и серый оникс (Оушен)',
    details: 'Резные фигуры, барельеф, арочная вставка над порталом',
    img: 'assets/img/classic-griffins.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-tall-white',
    title: 'Высокий камин в неоклассике',
    category: 'classic',
    material: 'Белый мрамор',
    details: 'Облицовка короба до карниза, резные кронштейны и центральный медальон',
    img: 'assets/img/classic-tall-white.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-corner-beige',
    title: 'Угловой портал в гостиной',
    category: 'classic',
    material: 'Бежевый мрамор (Крема Марфил)',
    details: 'Вписан в эркерную стену с классическими молдингами',
    img: 'assets/img/classic-corner-beige.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'classic-carved-gold',
    title: 'Портал с резьбой и позолотой',
    category: 'classic',
    material: 'Белый оникс (Айвори)',
    details: 'Ручная доработка орнамента под классическую мебель',
    img: 'assets/img/classic-carved-gold.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-green-inlay',
    title: 'Ступенчатый портал с мозаикой',
    category: 'modern',
    material: 'Серый мрамор и зеленая каменная мозаика',
    details: 'Обрамление дровяной топки в спальне или гостиной',
    img: 'assets/img/classic-green-inlay.jpg',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'classic-diagonal-tall',
    title: 'Двухъярусный камин',
    category: 'classic',
    material: 'Белый мрамор (Пиргон Алас)',
    details: 'Подгонка рисунка плит по вертикали короба',
    img: 'assets/img/classic-diagonal-tall.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-beige-clean',
    title: 'Портал с резьбой',
    category: 'classic',
    material: 'Мрамор (Крема Марфил)',
    details: 'Встроенная линия биокамина между шкафами',
    img: 'assets/img/classic-beige-clean.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'modern-nero-finished',
    title: 'Черный портал с газовой топкой',
    category: 'classic',
    material: 'Мрамор (Неро Марквина)',
    details: 'Ступенчатое обрамление с контрастными белыми жилами',
    img: 'assets/img/modern-nero-finished.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'modern-white-stepped',
    title: 'Дровяной камин',
    category: 'modern',
    material: 'Белый мрамор (Волокас) и черный (Неро Марквина)',
    details: 'Четкая геометрия рамы, встроенный вентканал',
    img: 'assets/img/modern-white-stepped.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'modern-blue-niche',
    title: 'Портал с биотопкой',
    category: 'classic',
    material: 'Серо-белый мрамор (Бьянка Каррара)',
    details: 'Компактная установка между двумя буфетами',
    img: 'assets/img/modern-blue-niche.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'modern-onyx-bio',
    title: 'Биокамин с настенным панно',
    category: 'modern',
    material: 'Полосатый оникс (Тайгер)',
    details: 'Непрерывный переход рисунка от стены на подиум',
    img: 'assets/img/modern-onyx-bio.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'modern-emperador',
    title: 'Портал со стальной рамкой',
    category: 'classic',
    material: 'Мрамор (Гриджио Оробико)',
    details: 'Выгнутый карниз, зеркальное металлическое обрамление',
    img: 'assets/img/modern-emperador.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'modern-breccia-loft',
    title: 'Прямоугольный портал',
    category: 'modern',
    material: 'Мрамор (Грей Хармони)',
    details: 'Совпадение диагональных линий по углам рамы',
    img: 'assets/img/modern-breccia-loft.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'modern-travertine-curved',
    title: 'Дровяной камин',
    category: 'modern',
    material: 'Полосатый мрамор (Дайна Реале), бежевый (Крема Марфил)',
    details: 'Гнутая облицовка короба и выступающая топка',
    img: 'assets/img/modern-travertine-curved.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'country-loghouse',
    title: 'Камин в бревенчатом доме',
    category: 'wood',
    material: 'Зеленый мрамор (Индиан Грин), жёлтый (Крема Валенсия), коричневый (Бидасар Браун)',
    details: 'Широкие боковые скамьи и высокая огнеупорная стена',
    img: 'assets/img/country-loghouse.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'country-rustic',
    title: 'Рустикальный камин с дровницей',
    category: 'wood',
    material: 'Мрамор (Бидасар Браун) и колотый мрамор (Юрский)',
    details: 'Массивная верхняя полка и глубокие боковые банкетки',
    img: 'assets/img/country-rustic.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'onyx-portal-lit',
    title: 'Электрокамин с подсвеченным ониксом',
    category: 'onyx',
    material: 'Бежевый мрамор (Крема Марфил) и жёлтый оникс (Миели)',
    details: 'Встроенная мягкая подсветка каменных вставок вокруг топки',
    img: 'assets/img/onyx-portal-lit.jpg?v=20270102',
    unlitImg: 'assets/img/onyx-portal-unlit.jpg?v=20270102',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'onyx-bath-wall',
    title: 'Световой экран над раковиной',
    category: 'onyx',
    material: 'Кварцит (Тадж Махал)',
    details: 'Вертикальное панно на всю высоту стены и каменная столешница',
    img: 'assets/img/onyx-bath-wall.jpg',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'panel-black-gold',
    title: 'Декоративное панно и столешница',
    category: 'outdoor',
    material: 'Гранит с латунным обрамлением',
    details: 'Выразительный акцент в прихожей в тон столешнице',
    img: 'assets/img/panel-black-gold.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'panel-breccia',
    title: 'Настенная картина из слэба',
    category: 'outdoor',
    material: 'Натуральный мрамор (Бречия)',
    details: 'Скрытое крепление на стену с направленным светом',
    img: 'assets/img/panel-breccia.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'bath-sahara-onyx',
    title: 'Ванная с панно из оникса',
    category: 'interior',
    material: 'Черный мрамор (Сахара Нуар), коричневый мрамор (Мэджик Браун) и оникс (Тайгер) с подсветкой',
    details: 'Интегрированная чаша, подсветка задней панели',
    img: 'assets/img/bath-sahara-onyx.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'bath-marble-sink',
    title: 'Интегрированная раковина из мрамора',
    category: 'interior',
    material: 'Светло-серый мрамор',
    details: 'Толстый борт со скрытым примыканием и плинтусом',
    img: 'assets/img/bath-marble-sink.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'bath-green-marble',
    title: 'Столешница из зеленого мрамора',
    category: 'interior',
    material: 'Зеленый (Индиан Грин) и серый мрамор',
    details: 'Вырез под овальную чашу и облицовка стен ванной',
    img: 'assets/img/bath-green-marble.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'kitchen-white-marble',
    title: 'Угловая кухня со столешницей и фартуком',
    category: 'interior',
    material: 'Светлый мрамор (Бьянка Ибица)',
    details: 'Переход на подоконник и верхняя полочка по стене',
    img: 'assets/img/kitchen-white-marble.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'shelf-brass-onyx',
    title: 'Стеллаж с полками из кварцита',
    category: 'outdoor',
    material: 'Кварцит (Тадж Махал)',
    details: 'Комбинация металла, стекла и тонких каменных плит',
    img: 'assets/img/shelf-brass-onyx.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'other-marble-sill',
    title: 'Подоконник из тёмного мрамора',
    category: 'outdoor',
    material: 'Тёмный мрамор с фигурным профилем',
    details: 'Полированный подоконник сложной конфигурации с вырезом под откосы и мебель',
    img: 'assets/img/other-marble-sill.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'other-stone-table',
    title: 'Обеденный стол из натурального камня',
    category: 'outdoor',
    material: 'Чёрно-белый мрамор / гранит',
    details: 'Овальная столешница и две монолитные опоры с полированной кромкой',
    img: 'assets/img/other-stone-table.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'other-travertine-pedestal',
    title: 'Тумба-колонна и портал из травертина',
    category: 'outdoor',
    material: 'Натуральный травертин',
    details: 'Монолитная тумба-постамент с запилом углов под 45° в комплекте с каминным порталом',
    img: 'assets/img/other-travertine-pedestal.jpg',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'outdoor-granite-steps',
    title: 'Уличное крыльцо с гранитными ступенями',
    category: 'outdoor',
    material: 'Красно-коричневый гранит (Империал Рэд)',
    details: 'Вырез под колонны, стойкий к морозу и влаге камень',
    img: 'assets/img/outdoor-granite-steps.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'outdoor-fountain',
    title: 'Садовый пристенный фонтан',
    category: 'outdoor',
    material: 'Колотый камень и резная чаша',
    details: 'Металлический излив, устойчивое основание для улицы',
    img: 'assets/img/outdoor-fountain.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'country-travertine-benches',
    title: 'Дровяной камин в загородном стиле',
    category: 'wood',
    material: 'Травертин и тёмный мрамор',
    details: 'Боковые банкетки, тёмная верхняя полка и открытый очаг',
    img: 'assets/img/country-travertine-benches.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'modern-panda-bio',
    title: 'Портал с контрастными прожилками и биокамином',
    category: 'modern',
    material: 'Белый мрамор с чёрными прожилками',
    details: 'Ступенчатое обрамление с линейной биотопкой',
    img: 'assets/img/modern-panda-bio.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'modern-corner-breccia',
    title: 'Высокий угловой камин',
    category: 'modern',
    material: 'Светлый мрамор с коричневыми прожилками',
    details: 'Облицовка короба в угол комнаты, дровяная топка',
    img: 'assets/img/modern-corner-breccia.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'modern-timber-emperador',
    title: 'Прямоугольный портал в деревянном доме',
    category: 'modern',
    material: 'Коричнево-серый мрамор',
    details: 'Лаконичная геометрия портала в интерьере из бруса',
    img: 'assets/img/modern-timber-emperador.jpg',
    aspect: 'square',
    featured: false
  },
  {
    id: 'modern-low-white-bio',
    title: 'Низкий горизонтальный биокамин',
    category: 'modern',
    material: 'Белый мрамор',
    details: 'Монолитный пристенный подиум с линией огня',
    img: 'assets/img/modern-low-white-bio.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'modern-brick-grey-bio',
    title: 'Портал с биокамином в стиле лофт',
    category: 'modern',
    material: 'Серый мрамор',
    details: 'Минималистичная рама на фоне кирпичной стены',
    img: 'assets/img/modern-brick-grey-bio.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'modern-tall-panda',
    title: 'Высокий монолитный камин до потолка',
    category: 'modern',
    material: 'Контрастный чёрно-белый мрамор',
    details: 'Вертикальная раскладка слэбов и широкая ниша под очаг',
    img: 'assets/img/modern-tall-panda.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'modern-sculpted-white',
    title: 'Камин со сложной геометрией',
    category: 'modern',
    material: 'Белый мрамор с серыми прожилками',
    details: 'Выразительный рисунок камня и широкая дровяная топка',
    img: 'assets/img/modern-sculpted-white.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'modern-burgundy-rect',
    title: 'Минималистичный прямоугольный портал',
    category: 'modern',
    material: 'Тёмный бордово-коричневый мрамор',
    details: 'Чёткие грани и полированная поверхность с белыми прожилками',
    img: 'assets/img/modern-burgundy-rect.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-dark-green',
    title: 'Классический портал из зелёного мрамора',
    category: 'classic',
    material: 'Тёмно-зелёный мрамор',
    details: 'Портал в классической гостиной с глубоким цветом камня',
    img: 'assets/img/classic-dark-green.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-grey-veined',
    title: 'Классический портал с дровяной топкой',
    category: 'classic',
    material: 'Серо-коричневый мрамор с выразительным рисунком',
    details: 'Многоступенчатый карниз и цельная облицовка',
    img: 'assets/img/classic-grey-veined.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'classic-arched-beige',
    title: 'Классический портал с арочной топкой',
    category: 'classic',
    material: 'Тёплый бежевый мрамор',
    details: 'Фигурный арочный вырез и профилированный карниз',
    img: 'assets/img/classic-arched-beige.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'classic-white-dark-inner',
    title: 'Двухцветный классический портал',
    category: 'classic',
    material: 'Белый мрамор и тёмный мрамор',
    details: 'Светлая внешняя рама с контрастной тёмной внутренней вставкой',
    img: 'assets/img/classic-white-dark-inner.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'classic-light-castiron',
    title: 'Светлый портал с чугунной топкой',
    category: 'classic',
    material: 'Светло-серый мрамор',
    details: 'Классическое обрамление и фигурная напольная плита',
    img: 'assets/img/classic-light-castiron.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-bookshelf-bio',
    title: 'Светлый ступенчатый портал с биокамином',
    category: 'classic',
    material: 'Светлый бежевый мрамор',
    details: 'Широкая линия огня, вписанная между книжными стеллажами',
    img: 'assets/img/classic-bookshelf-bio.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'classic-between-vitrine',
    title: 'Компактный портал в нише между витринами',
    category: 'classic',
    material: 'Бежевый мрамор',
    details: 'Точная посадка по размерам между светлыми шкафами',
    img: 'assets/img/classic-between-vitrine.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-black-frame',
    title: 'Светлый портал с чёрной рамкой очага',
    category: 'classic',
    material: 'Кремовый и чёрный мрамор',
    details: 'Контрастное внутреннее обрамление топки',
    img: 'assets/img/classic-black-frame.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'classic-fluted-bio',
    title: 'Портал с каннелюрами и биотопкой',
    category: 'classic',
    material: 'Кремовый мрамор',
    details: 'Рельефные колонны и встроенная линия живого огня',
    img: 'assets/img/classic-fluted-bio.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-emperador-white-top',
    title: 'Портал из коричневого мрамора с белой полкой',
    category: 'classic',
    material: 'Коричневый мрамор (Emperador) и белый мрамор',
    details: 'Контрастный светлый карниз и выразительная фактура камня',
    img: 'assets/img/classic-emperador-white-top.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'classic-wide-travertine',
    title: 'Широкий классический портал',
    category: 'classic',
    material: 'Бежевый травертин',
    details: 'Спокойная геометрия и широкое обрамление топки',
    img: 'assets/img/classic-wide-travertine.jpg',
    aspect: 'square',
    featured: false
  },
  {
    id: 'classic-candle-portal',
    title: 'Декоративный портал (фальш-камин)',
    category: 'classic',
    material: 'Светлый бежевый мрамор',
    details: 'Ступенчатый карниз и оформление ниши со свечами',
    img: 'assets/img/classic-candle-portal.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-compact-dark',
    title: 'Компактный портал из тёмного мрамора',
    category: 'classic',
    material: 'Тёмно-серый мрамор',
    details: 'Небольшой пристенный портал с классической полкой',
    img: 'assets/img/classic-compact-dark.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-stepped-white',
    title: 'Ступенчатый портал в стиле неоклассика',
    category: 'classic',
    material: 'Белый мрамор с серыми прожилками',
    details: 'Чёткие ступенчатые профили вокруг очага',
    img: 'assets/img/classic-stepped-white.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-ornate-beige',
    title: 'Резной классический портал с орнаментом',
    category: 'classic',
    material: 'Светлый бежевый мрамор',
    details: 'Резные кронштейны, центральный картуш и тонкая деталировка',
    img: 'assets/img/classic-ornate-beige.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-gold-green-tv',
    title: 'Резной портал из пёстрого мрамора под ТВ',
    category: 'classic',
    material: 'Золотисто-зелёный мрамор',
    details: 'Насыщенный рисунок камня и резьба в классической гостиной',
    img: 'assets/img/classic-gold-green-tv.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-two-tier-hood',
    title: 'Двухъярусный неоклассический камин',
    category: 'classic',
    material: 'Бежевый и белый мрамор с прожилками',
    details: 'Классический портал с дровяной топкой и мраморной панелью короба',
    img: 'assets/img/classic-two-tier-hood.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'other-vented-sill',
    title: 'Подоконник с прорезями для конвекции',
    category: 'outdoor',
    material: 'Тёмный мрамор',
    details: 'Фрезерованные вентиляционные слоты над радиатором отопления',
    img: 'assets/img/other-vented-sill.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'outdoor-bbq-counter',
    title: 'Столешница с мойкой для зоны барбекю',
    category: 'outdoor',
    material: 'Тёмный натуральный камень',
    details: 'Уличная рабочая поверхность с врезной мойкой в беседке',
    img: 'assets/img/outdoor-bbq-counter.jpg',
    aspect: 'landscape',
    featured: false
  }
];

/* Pricing breakdown cases:
 * Formula: Модель и чертеж + Материал и комплектация (Б) + Работа цеха + Доставка и монтаж = Цена
 * Every figure is clearly labeled as an illustrative example.
 */
window.PRICING_CASES = [
  {
    id: 'case-classic',
    tabLabel: 'Классический портал №1',
    title: 'Классический портал №1',
    summary: 'Данная модель достаточно универсальна: в неё можно встроить топку на любой вид топлива',
    finishedImg: 'assets/img/varshava-finished.jpg',
    finishedOrient: 'landscape',
    finishedCaption: 'Портал Варшава в мраморе Крема Нова в готовом интерьере',
    workshopImg: 'assets/img/workshop-white-carved.jpg',
    workshopOrient: 'portrait',
    workshopCaption: 'Контрольная сборка аналогичного портала в цехе на струбцинах',
    cadCaption: 'Подробный чертеж ВАРШАВА 1200×1100×300 мм: фасад, боковой вид и разрез А-А',
    model3dCaption: 'Хватайте и оттягивайте любую деталь мышкой, либо двигайте курсор по фону, чтобы менять зазор',
    interactive3d: {
      interior: 'varshava',
      baseSpread: 0.42,
      layers: [
        { id: '01_plita',      group: 'plita',      img: 'assets/img/portal3d/01_plita.png?v=20270102',      dx:  0.00, dy:   4.2, phase: 0.0, amp: 0.28, anchorX: 63.43, anchorY: 79.04, hitPoly: [[15.0, 81.5], [60.0, 73.0], [65.0, 77.5], [64.0, 83.0], [20.33, 91.5], [15.67, 87.0]] },
        { id: '03_kolonna_r',  group: 'kolonny',    img: 'assets/img/portal3d/03_kolonna_r.png?v=20270102',  dx:  4.60, dy:  -0.9, phase: 1.1, amp: 0.40, anchorX: 61.96, anchorY: 52.63, hitPoly: [[49.67, 28.0], [58.33, 26.0], [63.0, 30.5], [63.67, 77.5], [56.33, 78.5], [53.33, 78.0], [49.67, 74.5]] },
        { id: '04_nizh_perem', group: 'nizh_perem', img: 'assets/img/portal3d/04_nizh_perem.png?v=20270102', dx:  2.40, dy:   3.0, phase: 2.0, amp: 0.36, anchorX: 51.53, anchorY: 75.07, hitPoly: [[25.33, 72.5], [49.67, 67.5], [53.67, 71.5], [53.67, 78.0], [29.0, 83.0], [25.33, 79.5]] },
        { id: '05_topka',      group: 'topka',      img: 'assets/img/portal3d/05_topka.png?v=20270102',      dx:  3.90, dy:   2.4, phase: 2.8, amp: 0.46, anchorX: 51.95, anchorY: 54.33, hitPoly: [[25.33, 40.0], [49.67, 35.0], [53.33, 38.0], [53.0, 70.5], [28.33, 75.0], [25.33, 72.0]] },
        { id: '02_kolonna_l',  group: 'kolonny',    img: 'assets/img/portal3d/02_kolonna_l.png?v=20270102',  dx: -4.60, dy:   0.9, phase: 1.1, amp: 0.40, anchorX: 25.71, anchorY: 60.51, hitPoly: [[16.33, 34.5], [25.0, 32.5], [29.0, 36.0], [29.0, 83.0], [28.0, 84.5], [20.0, 85.0], [16.33, 81.0]] },
        { id: '06_verh_perem', group: 'verh_perem', img: 'assets/img/portal3d/06_verh_perem.png?v=20270102', dx:  0.00, dy:  -6.4, phase: 3.7, amp: 0.48, anchorX: 61.96, anchorY: 24.78, hitPoly: [[16.33, 26.0], [58.33, 17.5], [63.0, 22.0], [63.33, 30.5], [53.67, 38.5], [29.0, 43.0], [20.0, 38.0], [16.0, 34.0]] },
        { id: '07_polka',      group: 'polka',      img: 'assets/img/portal3d/07_polka.png?v=20270102',      dx:  0.00, dy: -11.8, phase: 4.5, amp: 0.56, anchorX: 63.40, anchorY: 19.77, hitPoly: [[15.67, 23.5], [59.33, 15.0], [64.33, 19.5], [63.33, 22.0], [20.67, 30.0], [15.67, 25.0]] }
      ],
      callouts: [
        { group: 'polka',      layerId: '07_polka',      label: 'Верхняя полка',             labelY: 14 },
        { group: 'verh_perem', layerId: '06_verh_perem', label: 'Верхняя перемычка с фризом', labelY: 29 },
        { group: 'kolonny',    layerId: '03_kolonna_r',  label: 'Левая и правая колонны',    labelY: 45 },
        { group: 'topka',      layerId: '05_topka',      label: 'Топка (дровяная или био)',  labelY: 60 },
        { group: 'nizh_perem', layerId: '04_nizh_perem', label: 'Нижняя перемычка',          labelY: 75 },
        { group: 'plita',      layerId: '01_plita',      label: 'Нижняя плита',              labelY: 89 }
      ]
    },
    cadSvg: `
      <svg class="tech-svg" viewBox="0 0 760 510" role="img" aria-label="Чертеж портала ВАРШАВА 1200x1100x300">
        <defs>
          <pattern id="gridVarshava" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" stroke-opacity="0.07" stroke-width="1"/>
          </pattern>
          <pattern id="hatchVarshava" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.2"/>
          </pattern>
        </defs>
        <rect width="760" height="510" fill="url(#gridVarshava)"/>

        <!-- Scale: 1 mm = 0.28 px. Front origin X=110 (left of 1225mm base), Y_bottom=322 -->
        <!-- 1200mm = 336px, 1225mm = 343px, 1100mm = 308px (top Y=14? Shift base Y=342 so top Y=34) -->
        <!-- Scale: 0.26 px/mm -> 1200=312, 1225=318.5, 1100=286, 670=174.2, 560=145.6, 300=78, 320=83.2 -->
        <!-- Front left shelf x=122, w=312 (end=434), top y=42, bot y=328 -->

        <!-- FRONT ELEVATION -->
        <!-- Top shelf (1200mm) -->
        <rect x="122" y="42" width="312" height="7" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.5"/>
        <rect x="125" y="49" width="306" height="5" fill="none" stroke="currentColor" stroke-width="1.2"/>
        <!-- Frieze beam with 3 horizontal capsule flutes (middle wider!) -->
        <rect x="128" y="54" width="300" height="34" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.5"/>
        <rect x="155" y="60" width="246" height="4.5" rx="2.25" fill="none" stroke="currentColor" stroke-width="1.1"/>
        <rect x="145" y="68.7" width="266" height="4.5" rx="2.25" fill="none" stroke="currentColor" stroke-width="1.1"/>
        <rect x="155" y="77.5" width="246" height="4.5" rx="2.25" fill="none" stroke="currentColor" stroke-width="1.1"/>
        <!-- Frieze bottom collar -->
        <rect x="124" y="88" width="308" height="4.5" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>

        <!-- Left column (outer x=128..191, pilaster 128..174, inner jamb 174..191) -->
        <rect x="128" y="92.5" width="46" height="177" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.4"/>
        <rect x="174" y="92.5" width="17" height="177" fill="none" stroke="currentColor" stroke-width="1.2"/>
        <!-- 3 vertical rounded-top flutes (center taller) -->
        <path d="M137.5,269.5 L137.5,127 A2.2,2.2 0 0 1 141.9,127 L141.9,269.5" fill="none" stroke="currentColor" stroke-width="1.05"/>
        <path d="M148.8,269.5 L148.8,117 A2.2,2.2 0 0 1 153.2,117 L153.2,269.5" fill="none" stroke="currentColor" stroke-width="1.05"/>
        <path d="M160.1,269.5 L160.1,127 A2.2,2.2 0 0 1 164.5,127 L164.5,269.5" fill="none" stroke="currentColor" stroke-width="1.05"/>
        <!-- Left base pedestal -->
        <rect x="124" y="269.5" width="53" height="32.5" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.4"/>
        <line x1="124" y1="273.5" x2="177" y2="273.5" stroke="currentColor" stroke-width="1"/>

        <!-- Right column -->
        <rect x="382" y="92.5" width="46" height="177" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.4"/>
        <rect x="365" y="92.5" width="17" height="177" fill="none" stroke="currentColor" stroke-width="1.2"/>
        <path d="M391.5,269.5 L391.5,127 A2.2,2.2 0 0 1 395.9,127 L395.9,269.5" fill="none" stroke="currentColor" stroke-width="1.05"/>
        <path d="M402.8,269.5 L402.8,117 A2.2,2.2 0 0 1 407.2,117 L407.2,269.5" fill="none" stroke="currentColor" stroke-width="1.05"/>
        <path d="M414.1,269.5 L414.1,127 A2.2,2.2 0 0 1 418.5,127 L418.5,269.5" fill="none" stroke="currentColor" stroke-width="1.05"/>
        <!-- Right base pedestal -->
        <rect x="379" y="269.5" width="53" height="32.5" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.4"/>
        <line x1="379" y1="273.5" x2="432" y2="273.5" stroke="currentColor" stroke-width="1"/>

        <!-- Inner lintel apron above firebox -->
        <rect x="191" y="92.5" width="174" height="31.5" fill="none" stroke="currentColor" stroke-width="1.3"/>
        <!-- Firebox opening (670x560 -> 174x145.6) -->
        <rect x="191" y="124" width="174" height="145.5" fill="currentColor" fill-opacity="0.03" stroke="#b42318" stroke-width="1.5"/>
        <!-- Dashed firebox outer casing -->
        <rect x="184" y="117" width="188" height="159" fill="none" stroke="#b42318" stroke-width="0.95" stroke-dasharray="6 4" stroke-opacity="0.85"/>
        <!-- Lower bridge (670x125) -->
        <rect x="191" y="269.5" width="174" height="32.5" fill="none" stroke="currentColor" stroke-width="1.3"/>
        <!-- Dashed bio-burner outline -->
        <rect x="218" y="254" width="120" height="15.5" fill="none" stroke="#b42318" stroke-width="0.95" stroke-dasharray="5 3"/>

        <!-- Bottom plinth (1225x100 -> 318.5x26) -->
        <rect x="118.7" y="302" width="318.6" height="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.4"/>
        <rect x="122" y="308" width="312" height="20" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>

        <!-- Section arrows A - A -->
        <line x1="78" y1="205" x2="108" y2="205" stroke="var(--accent)" stroke-width="1.2"/>
        <line x1="93" y1="176" x2="93" y2="205" stroke="var(--accent)" stroke-width="1.2"/>
        <polyline points="87,197 93,205 99,197" fill="none" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="80" y="170" fill="var(--accent)" font-size="13" font-weight="600" font-family="inherit">А</text>

        <line x1="448" y1="205" x2="478" y2="205" stroke="var(--accent)" stroke-width="1.2"/>
        <line x1="463" y1="176" x2="463" y2="205" stroke="var(--accent)" stroke-width="1.2"/>
        <polyline points="457,197 463,205 469,197" fill="none" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="458" y="170" fill="var(--accent)" font-size="13" font-weight="600" font-family="inherit">А</text>

        <!-- Front Dimensions -->
        <line x1="122" y1="24" x2="434" y2="24" stroke="currentColor" stroke-width="1"/>
        <line x1="122" y1="18" x2="122" y2="42" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.5"/>
        <line x1="434" y1="18" x2="434" y2="42" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.5"/>
        <text x="278" y="19" text-anchor="middle" fill="currentColor" font-size="11.5" font-family="inherit">1200 мм</text>

        <line x1="118.7" y1="348" x2="437.3" y2="348" stroke="currentColor" stroke-width="1"/>
        <line x1="118.7" y1="328" x2="118.7" y2="354" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.5"/>
        <line x1="437.3" y1="328" x2="437.3" y2="354" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.5"/>
        <text x="278" y="363" text-anchor="middle" fill="currentColor" font-size="11.5" font-family="inherit">1225 мм (нижняя плита)</text>

        <line x1="191" y1="154" x2="365" y2="154" stroke="currentColor" stroke-width="0.95"/>
        <text x="278" y="149" text-anchor="middle" fill="currentColor" font-size="11" font-family="inherit">670 мм</text>

        <line x1="216" y1="124" x2="216" y2="269.5" stroke="currentColor" stroke-width="0.95"/>
        <text x="221" y="200" text-anchor="start" fill="currentColor" font-size="11" font-family="inherit">560</text>

        <line x1="498" y1="42" x2="498" y2="328" stroke="var(--accent)" stroke-width="1.1"/>
        <line x1="434" y1="42" x2="504" y2="42" stroke="var(--accent)" stroke-width="0.6" stroke-opacity="0.5"/>
        <line x1="434" y1="328" x2="504" y2="328" stroke="var(--accent)" stroke-width="0.6" stroke-opacity="0.5"/>
        <text x="505" y="188" fill="var(--accent)" font-size="11.5" font-weight="600" font-family="inherit">1100</text>

        <!-- SIDE ELEVATION (X=605..683 -> 300mm=78px, plinth 320mm=83.2px) -->
        <rect x="605" y="42" width="78" height="12" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.4"/>
        <rect x="609" y="54" width="74" height="34" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.4"/>
        <rect x="606" y="88" width="77" height="4.5" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
        <rect x="609" y="92.5" width="74" height="177" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.4"/>
        <rect x="605" y="269.5" width="78" height="32.5" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.4"/>
        <rect x="600" y="302" width="83" height="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.4"/>
        <rect x="604" y="308" width="79" height="20" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
        <!-- Dashed firebox side -->
        <rect x="631" y="124" width="52" height="145.5" fill="none" stroke="#b42318" stroke-width="1" stroke-dasharray="6 4"/>
        <rect x="642" y="256" width="26" height="13.5" fill="none" stroke="#b42318" stroke-width="0.9"/>

        <!-- Side dimensions -->
        <line x1="605" y1="24" x2="683" y2="24" stroke="currentColor" stroke-width="1"/>
        <text x="644" y="19" text-anchor="middle" fill="currentColor" font-size="11" font-family="inherit">300</text>
        <line x1="600" y1="348" x2="683" y2="348" stroke="currentColor" stroke-width="1"/>
        <text x="642" y="363" text-anchor="middle" fill="currentColor" font-size="11" font-family="inherit">320</text>

        <!-- Vertical section ticks on side view -->
        <line x1="582" y1="42" x2="582" y2="328" stroke="currentColor" stroke-width="0.9"/>
        <line x1="576" y1="42" x2="605" y2="42" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.5"/>
        <line x1="576" y1="91" x2="605" y2="91" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.5"/>
        <line x1="576" y1="138" x2="609" y2="138" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.5"/>
        <line x1="576" y1="269.5" x2="605" y2="269.5" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.5"/>
        <line x1="576" y1="302" x2="600" y2="302" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.5"/>
        <line x1="576" y1="328" x2="604" y2="328" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.5"/>
        <text x="572" y="70" text-anchor="end" fill="currentColor" font-size="9.5" font-family="inherit">190</text>
        <text x="572" y="118" text-anchor="end" fill="currentColor" font-size="9.5" font-family="inherit">182</text>
        <text x="572" y="206" text-anchor="end" fill="currentColor" font-size="9.5" font-family="inherit">498</text>
        <text x="572" y="289" text-anchor="end" fill="currentColor" font-size="9.5" font-family="inherit">125</text>
        <text x="572" y="319" text-anchor="end" fill="currentColor" font-size="9.5" font-family="inherit">100</text>

        <!-- SECTION A-A (bottom plan) -->
        <text x="278" y="394" text-anchor="middle" fill="var(--accent)" font-size="13" font-weight="600" font-family="inherit">Разрез А-А (вид сверху)</text>
        <rect x="118.7" y="406" width="318.6" height="82" fill="none" stroke="currentColor" stroke-width="1.3"/>
        <!-- Left hatched L-column -->
        <polygon points="128,406 141,406 141,468 174,468 174,460 191,460 191,466 179,466 179,476 128,476" fill="url(#hatchVarshava)" stroke="currentColor" stroke-width="1.2"/>
        <!-- Right hatched L-column -->
        <polygon points="428,406 415,406 415,468 382,468 382,460 365,460 365,466 377,466 377,476 428,476" fill="url(#hatchVarshava)" stroke="currentColor" stroke-width="1.2"/>
        <!-- Firebox plan outline -->
        <polyline points="186,460 186,416 370,416 370,460" fill="none" stroke="#b42318" stroke-width="1.3"/>
      </svg>
    `,
    model3dSvg: ``,
    parts: [
      { key: 'Модель и чертеж', desc: '1200х1100х300мм', price: 'от 10 000 ₽' },
      { key: 'Камень', desc: 'Мрамор Крема Нова (Турция)', price: 'от 50 000 ₽' },
      { key: 'Топка', desc: 'Стальной очаг и биогорелка (РФ, Китай)', price: 'от 40 000 ₽' },
      { key: 'Работа цеха', desc: 'Изготовление и сборка "в сухую"', price: 'от 55 000 ₽' },
      { key: 'Доставка и монтаж', desc: 'Доставка деталей портала, монтаж-склейка', price: 'от 35 000 ₽' }
    ],
    total: 'от 195 000 ₽',
    disclaimer: 'Пример на фото был изготовлен из мрамора Крема Нова в размерах 1100х1000х250 мм летом 2026 года, и обошёлся клиенту в 175 000 ₽'
  },
  {
    id: 'case-nero',
    tabLabel: 'Камин в стиле Хай-тек',
    title: 'Дровяной камин',
    summary: 'Камин с панорамным стеклом, облицованный мрамором Неро Марквина',
    finishedImg: 'assets/img/hero-nero-monolith.jpg',
    finishedOrient: 'portrait',
    finishedCaption: 'Дровяной камин в Хай-тек стиле из мрамора Неро Марквина',
    cadCaption: 'Архитектурный чертёж пристенного камина Nero Marquina: боковой вид, фасад, разрез А-А и узлы вентрешёток',
    model3dCaption: 'Хватайте и оттягивайте любую деталь мышкой, либо двигайте курсор по фону, чтобы менять зазор',
    interactive3d: {
      interior: 'hitech',
      cmsPrefix: 'ht3d_label_',
      baseSpread: 0.44,
      layers: [
        { id: '00_osnovanie',  group: 'osnovanie',  img: 'assets/img/hitech3d/00_osnovanie.png?v=20270102',  dx:  1.50, dy:   2.0, phase: 0.3, amp: 0.22, anchorX: 39.42, anchorY: 82.06, hitPoly: [[24.0, 78.38], [25.08, 77.5], [31.42, 74.38], [39.42, 78.5], [34.25, 89.62], [32.58, 90.0], [26.42, 87.5], [25.0, 86.88]] },
        { id: '01_podium',     group: 'podium',     img: 'assets/img/hitech3d/01_podium.png?v=20270102',     dx: -5.50, dy:   5.8, phase: 0.0, amp: 0.25, anchorX: 41.42, anchorY: 82.44, hitPoly: [[20.92, 79.25], [22.5, 77.38], [28.33, 73.12], [41.42, 78.5], [41.25, 86.0], [40.58, 86.88], [33.0, 91.5], [21.92, 86.88]] },
        { id: '02_peremychka', group: 'peremychka', img: 'assets/img/hitech3d/02_peremychka.png?v=20270102', dx:  6.20, dy:  -0.6, phase: 0.9, amp: 0.36, anchorX: 41.42, anchorY: 69.31, hitPoly: [[27.25, 60.75], [27.42, 60.12], [28.67, 59.38], [41.33, 64.62], [41.42, 78.12], [40.75, 78.88], [38.92, 78.75], [27.33, 74.0]] },
        { id: '03_topka',      group: 'topka',      img: 'assets/img/hitech3d/03_topka.png?v=20270102',      dx: -4.60, dy:   0.6, phase: 1.8, amp: 0.42, anchorX: 38.42, anchorY: 71.56, hitPoly: [[23.5, 77.12], [23.75, 64.62], [24.83, 63.62], [36.33, 64.0], [38.42, 66.12], [37.75, 79.38], [33.75, 82.12], [28.5, 80.25]] },
        { id: '04_korob_niz',  group: 'korob_niz',  img: 'assets/img/hitech3d/04_korob_niz.png?v=20270102',  dx:  0.00, dy:  -2.8, phase: 2.7, amp: 0.38, anchorX: 41.42, anchorY: 54.75, hitPoly: [[20.92, 51.38], [22.75, 43.38], [41.0, 45.25], [41.42, 48.12], [39.83, 65.75], [33.83, 69.88], [29.58, 68.38], [21.5, 64.88]] },
        { id: '05_korob_sred', group: 'korob_sred', img: 'assets/img/hitech3d/05_korob_sred.png?v=20270102', dx:  0.00, dy:  -6.4, phase: 3.5, amp: 0.45, anchorX: 41.42, anchorY: 34.44, hitPoly: [[20.92, 31.13], [21.33, 24.5], [26.5, 20.12], [41.33, 24.25], [40.75, 44.88], [38.92, 46.5], [33.5, 50.0], [21.42, 44.88]] },
        { id: '06_korob_verh', group: 'korob_verh', img: 'assets/img/hitech3d/06_korob_verh.png?v=20270102', dx:  0.00, dy: -10.0, phase: 4.3, amp: 0.52, anchorX: 41.42, anchorY: 19.44, hitPoly: [[20.92, 11.62], [21.33, 10.88], [41.17, 15.38], [41.42, 19.62], [41.17, 24.12], [37.25, 27.12], [30.67, 28.25], [21.75, 24.62]] }
      ],
      callouts: [
        { group: 'korob_verh', layerId: '06_korob_verh', label: 'Верхний П-образный ярус',             labelY: 11 },
        { group: 'korob_sred', layerId: '05_korob_sred', label: 'Средний П-образный ярус',             labelY: 24 },
        { group: 'korob_niz',  layerId: '04_korob_niz',  label: 'Нижний П-образный ярус (45°)',        labelY: 37 },
        { group: 'peremychka', layerId: '02_peremychka', label: 'Два Г-образных столбика',             labelY: 50 },
        { group: 'topka',      layerId: '03_topka',      label: 'Дровяная топка с панорамным стеклом', labelY: 63 },
        { group: 'osnovanie',  layerId: '00_osnovanie',  label: 'Кирпичное основание топки',           labelY: 76 },
        { group: 'podium',     layerId: '01_podium',     label: 'П-образный подиум с решётками',       labelY: 89 }
      ]
    },
    cadSvg: `
      <svg class="tech-svg" viewBox="0 0 760 510" role="img" aria-label="Чертёж пристенного камина Nero Marquina по Камин Nero Marquina Иван.pdf">
        <defs>
          <pattern id="gridNeroCad" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" stroke-opacity="0.07" stroke-width="1"/>
          </pattern>
          <pattern id="hatchNero" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.2"/>
          </pattern>
        </defs>
        <rect width="760" height="510" fill="url(#gridNeroCad)"/>

        <!-- Scale: 0.112 px/mm -> 3212mm = 360px (y=36..396), 965mm = 108px, 752mm = 84px -->
        <!-- Titles -->
        <text x="148" y="24" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600" font-family="inherit">Вид сбоку</text>
        <text x="358" y="24" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600" font-family="inherit">Фасад</text>
        <text x="598" y="24" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600" font-family="inherit">Разрез А-А (уровень топки)</text>

        <!-- LEFT SIDE VIEW (wall on right edge x=190, front on left x=106 -> width 84px = 752mm) -->
        <!-- Top tier 555mm = 62px (y=36..98) with ceiling notch 500x190 = 56x21px at top-rear -->
        <polygon points="106,36 134,36 134,57 190,57 190,98 106,98" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
        <!-- Middle tier 876mm = 98px (y=98..196) -->
        <rect x="106" y="98" width="84" height="98" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.5"/>
        <!-- Lower tier 851mm = 95px (y=196..291) -->
        <rect x="106" y="196" width="84" height="95" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.5"/>
        <!-- Firebox dashed upper casing inside hood -->
        <polyline points="122,291 122,232 174,232 174,291" fill="none" stroke="#b42318" stroke-width="0.95" stroke-dasharray="5 3"/>
        <!-- Middle zone 585mm = 66px (y=291..357): rear stone bridge 125mm=14px (x=176..190) + 500mm glass=56px (x=118..174) -->
        <rect x="176" y="291" width="14" height="66" fill="url(#hatchNero)" stroke="currentColor" stroke-width="1.4"/>
        <rect x="118" y="292" width="56" height="64" fill="var(--accent)" fill-opacity="0.06" stroke="#b42318" stroke-width="1.4"/>
        <!-- Podium 345mm = 39px (y=357..396) framing brick pedestal (dashed terracotta) + intake slot 202x62 -->
        <rect x="106" y="357" width="84" height="39" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5"/>
        <rect x="120" y="360" width="70" height="36" fill="#b42318" fill-opacity="0.08" stroke="#b42318" stroke-width="0.95" stroke-dasharray="4 3"/>
        <rect x="137" y="371" width="23" height="7" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-width="1"/>
        <!-- Floor line -->
        <line x1="76" y1="396" x2="438" y2="396" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.65"/>

        <!-- Side vertical dimensions -->
        <line x1="88" y1="36" x2="88" y2="396" stroke="currentColor" stroke-width="0.9"/>
        <line x1="83" y1="36" x2="106" y2="36" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.5"/>
        <line x1="83" y1="98" x2="106" y2="98" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.5"/>
        <line x1="83" y1="196" x2="106" y2="196" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.5"/>
        <line x1="83" y1="291" x2="106" y2="291" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.5"/>
        <line x1="83" y1="357" x2="106" y2="357" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.5"/>
        <line x1="83" y1="396" x2="106" y2="396" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.5"/>
        <text x="79" y="70" text-anchor="end" fill="currentColor" font-size="9.5" font-family="inherit">555</text>
        <text x="79" y="150" text-anchor="end" fill="currentColor" font-size="9.5" font-family="inherit">876</text>
        <text x="79" y="247" text-anchor="end" fill="currentColor" font-size="9.5" font-family="inherit">851</text>
        <text x="79" y="328" text-anchor="end" fill="currentColor" font-size="9.5" font-family="inherit">585</text>
        <text x="79" y="380" text-anchor="end" fill="currentColor" font-size="9.5" font-family="inherit">345</text>
        <!-- Notch callout -->
        <text x="162" y="51" text-anchor="middle" fill="var(--accent)" font-size="8.5" font-family="inherit">500×190</text>
        <!-- Rear bridge side dim -->
        <text x="183" y="286" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="inherit">125</text>
        <!-- Side width dim -->
        <line x1="106" y1="414" x2="190" y2="414" stroke="currentColor" stroke-width="0.95"/>
        <line x1="106" y1="396" x2="106" y2="420" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.5"/>
        <line x1="190" y1="396" x2="190" y2="420" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.5"/>
        <text x="148" y="428" text-anchor="middle" fill="currentColor" font-size="10.5" font-family="inherit">752 мм</text>

        <!-- FRONT ELEVATION (x=304..412 -> width 108px = 965mm) -->
        <!-- Hood tiers -->
        <rect x="304" y="36" width="108" height="62" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
        <rect x="304" y="98" width="108" height="98" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.5"/>
        <rect x="304" y="196" width="108" height="95" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.5"/>
        <!-- Front convection vent 652x60 -> 73x7px centered (156.5 | 652 | 156.5) -->
        <rect x="321.5" y="79" width="73" height="7" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-width="1.1"/>
        <!-- Firebox dashed upper casing -->
        <polyline points="317,291 317,232 399,232 399,291" fill="none" stroke="#b42318" stroke-width="0.95" stroke-dasharray="5 3"/>
        <!-- Two L-shaped corner pillars behind firebox (left & right) -->
        <rect x="304" y="291" width="14.5" height="66" fill="url(#hatchNero)" stroke="currentColor" stroke-width="1.1"/>
        <rect x="397.5" y="291" width="14.5" height="66" fill="url(#hatchNero)" stroke="currentColor" stroke-width="1.1"/>
        <!-- Panoramic firebox 732x570 -> 82x64px -->
        <rect x="317" y="292" width="82" height="64" fill="var(--accent)" fill-opacity="0.06" stroke="#b42318" stroke-width="1.5"/>
        <!-- Hollow U-shaped podium 965x345 framing brick base (dashed terracotta) -->
        <rect x="304" y="357" width="108" height="39" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5"/>
        <rect x="319" y="360" width="78" height="36" fill="#b42318" fill-opacity="0.08" stroke="#b42318" stroke-width="0.95" stroke-dasharray="4 3"/>
        <!-- Section arrows A - A -->
        <line x1="278" y1="324" x2="300" y2="324" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="272" y="328" text-anchor="end" fill="var(--accent)" font-size="11" font-weight="600" font-family="inherit">А</text>
        <line x1="416" y1="324" x2="438" y2="324" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="444" y="328" fill="var(--accent)" font-size="11" font-weight="600" font-family="inherit">А</text>

        <!-- Front dimensions -->
        <line x1="321.5" y1="68" x2="394.5" y2="68" stroke="currentColor" stroke-width="0.85"/>
        <text x="358" y="64" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="inherit">652</text>
        <line x1="317" y1="326" x2="399" y2="326" stroke="#b42318" stroke-width="0.85"/>
        <text x="358" y="321" text-anchor="middle" fill="#b42318" font-size="9.5" font-family="inherit">732×570</text>
        <line x1="304" y1="414" x2="412" y2="414" stroke="currentColor" stroke-width="0.95"/>
        <line x1="304" y1="396" x2="304" y2="420" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.5"/>
        <line x1="412" y1="396" x2="412" y2="420" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.5"/>
        <text x="358" y="428" text-anchor="middle" fill="currentColor" font-size="10.5" font-family="inherit">965 мм</text>

        <!-- Overall height 3212 between views -->
        <line x1="238" y1="36" x2="238" y2="396" stroke="var(--accent)" stroke-width="1.1"/>
        <line x1="233" y1="36" x2="304" y2="36" stroke="var(--accent)" stroke-width="0.5" stroke-opacity="0.45"/>
        <line x1="233" y1="396" x2="304" y2="396" stroke="var(--accent)" stroke-width="0.5" stroke-opacity="0.45"/>
        <text x="245" y="218" fill="var(--accent)" font-size="10.5" font-weight="600" font-family="inherit">3212</text>

        <!-- RIGHT COLUMN: HORIZONTAL SECTION A-A + VENT GRILLE DETAILS -->
        <!-- Outer wall line at y=68 -->
        <line x1="504" y1="68" x2="692" y2="68" stroke="currentColor" stroke-width="1.4" stroke-opacity="0.7"/>
        <text x="598" y="58" text-anchor="middle" fill="currentColor" font-size="9.5" fill-opacity="0.65" font-family="inherit">Стена (пристенный монтаж)</text>
        <!-- Podium dashed footprint 965x752 -> 144x112px (x=526..670, y=68..180) -->
        <rect x="526" y="68" width="144" height="112" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4" stroke-opacity="0.65"/>
        <!-- Two L-shaped (Г-образных) corner stone pillars (130x125 each, hollow 20mm wall) -->
        <polygon points="526,68 534,68 534,82 548,82 548,90 526,90" fill="url(#hatchNero)" stroke="currentColor" stroke-width="1.4"/>
        <polygon points="670,68 662,68 662,82 648,82 648,90 670,90" fill="url(#hatchNero)" stroke="currentColor" stroke-width="1.4"/>
        <text x="598" y="103" text-anchor="middle" fill="currentColor" font-size="9" font-weight="600" font-family="inherit">Два Г-образных столбика 130×125 мм</text>
        <!-- Panoramic firebox (732x500 -> 109x74px) centered -->
        <rect x="543.5" y="112" width="109" height="54" fill="var(--accent)" fill-opacity="0.06" stroke="#b42318" stroke-width="1.5"/>
        <!-- Glass arrows (3 sides!) -->
        <text x="598" y="138" text-anchor="middle" fill="#b42318" font-size="9.5" font-weight="600" font-family="inherit">Топка 732×500</text>
        <text x="598" y="151" text-anchor="middle" fill="#b42318" font-size="8.5" font-family="inherit">(стекло с 3 сторон)</text>
        <text x="598" y="198" text-anchor="middle" fill="currentColor" font-size="9.5" fill-opacity="0.7" font-family="inherit">Кирпичное основание внутри П-образного подиума</text>

        <!-- Vent Grille Details -->
        <line x1="504" y1="226" x2="692" y2="226" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.25"/>
        <text x="598" y="252" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="inherit">Узлы вентиляционных решёток</text>

        <!-- Upper front grille 680x90 (inner 650x60) -->
        <text x="598" y="276" text-anchor="middle" fill="currentColor" font-size="9.5" fill-opacity="0.75" font-family="inherit">Верхняя (выход тёплого воздуха)</text>
        <rect x="516" y="286" width="164" height="24" fill="none" stroke="#b42318" stroke-width="1.3"/>
        <rect x="523" y="290.5" width="150" height="15" fill="currentColor" fill-opacity="0.06" stroke="#b42318" stroke-width="1"/>
        <text x="598" y="301.5" text-anchor="middle" fill="#b42318" font-size="9" font-family="inherit">650 × 60 (наруж. 680×90)</text>

        <!-- Lower side intake grilles 230x90 (inner 200x60) x2 -->
        <text x="598" y="346" text-anchor="middle" fill="currentColor" font-size="9.5" fill-opacity="0.75" font-family="inherit">Нижние боковые (приток, 2 шт.)</text>
        <rect x="556" y="356" width="84" height="24" fill="none" stroke="#b42318" stroke-width="1.3"/>
        <rect x="562" y="360.5" width="72" height="15" fill="currentColor" fill-opacity="0.06" stroke="#b42318" stroke-width="1"/>
        <text x="598" y="371.5" text-anchor="middle" fill="#b42318" font-size="8.8" font-family="inherit">200×60</text>
        <text x="598" y="394" text-anchor="middle" fill="currentColor" font-size="8.8" fill-opacity="0.65" font-family="inherit">наруж. размер 230 × 90 мм</text>

        <!-- Bottom note -->
        <text x="358" y="468" text-anchor="middle" fill="var(--accent)" font-size="10.8" font-weight="600" font-family="inherit">Пристенный камин 965×3212×752 мм: топка на кирпичном основании, два Г-образных столбика и полые П-образные ярусы (запил 45°)</text>
        <text x="358" y="486" text-anchor="middle" fill="currentColor" font-size="10" fill-opacity="0.7" font-family="inherit">Облицовка из слэбов мрамора Nero Marquina (20 мм), скрытые швы под 45°</text>
      </svg>
    `,
    model3dSvg: ``,
    parts: [
      { key: 'Модель и проект', desc: 'Выезд на замеры: 965х3212х752мм', price: 'от 15 000 ₽' },
      { key: 'Камень', desc: 'Слэбы натурального мрамора Неро Марквина, 2 шт', price: 'от 180 000 ₽' },
      { key: 'Топка', desc: 'Дровяная топка с подъемным механизмом и панорамным стеклом', price: 'от 200 000 ₽' },
      { key: 'Работа цеха', desc: 'Раскрой деталей, запил всех наружных углов под 45°', price: 'от 120 000 ₽' },
      { key: 'Доставка и монтаж', desc: 'Бережная доставка, монтаж и склейка деталей, снятие фаски и полировка углов', price: 'от 115 000 ₽' }
    ],
    total: 'пример: ~620 000 ₽',
    disclaimer: 'Пример на фото выполнен из двух слэбов мрамора Неро Марквина (запил под 45°) с дровяной топкой с панорамным стеклом. Итоговая смета рассчитывается индивидуально под высоту потолка и модель топки.'
  },
  {
    id: 'case-onyx',
    tabLabel: 'Панно из оникса с подсветкой',
    title: 'Панно bookmatch из оникса с матричной подсветкой',
    summary: 'Зеркальная раскладка двух половин полупрозрачного оникса с одним вертикальным швом по центру, диммируемой LED-матрицей. Рисунок сходится «бабочкой» за счет зеркальной полировки двух соседних слэбов.',
    finishedImg: 'assets/img/hero-onyx-lit.jpg',
    finishedOrient: 'landscape',
    finishedCaption: 'Панно из двух половин оникса в интерьере гостиной',
    onyxToggle: true,
    unlitImg: 'assets/img/hero-onyx-unlit.jpg',
    litImg: 'assets/img/hero-onyx-lit.jpg',
    cadCaption: 'Схема раскладки 2 половин bookmatch (вертикальный шов) и разрез светового короба',
    model3dCaption: 'Анимация bookmatch: два соседних среза блока камня полируются и разворачиваются «книжкой». Вращайте мышкой или двигайте ползунок',
    interactive3d: {
      type: 'bookmatch3d',
      interior: 'bookmatch',
      litTex: 'assets/img/onyx-bookmatch-tex.jpg',
      unlitTex: 'assets/img/onyx-bookmatch-unlit-tex.jpg'
    },
    cadSvg: `
      <svg class="tech-svg" viewBox="0 0 680 420" role="img" aria-label="Чертеж панно из оникса из 2 половин с вертикальным швом">
        <defs>
          <pattern id="gridOnyx" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" stroke-opacity="0.09" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="680" height="420" fill="url(#gridOnyx)"/>
        <!-- 2 bookmatch halves with ONE vertical center seam -->
        <rect x="86" y="70" width="280" height="260" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="2"/>
        <line x1="226" y1="62" x2="226" y2="338" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="6 4"/>
        <!-- Mirrored butterfly wave lines across the vertical seam -->
        <path d="M226,112 Q188,136 146,102 M226,112 Q264,136 306,102" fill="none" stroke="currentColor" stroke-opacity="0.42" stroke-width="1.4"/>
        <path d="M226,168 Q170,192 126,154 M226,168 Q282,192 326,154" fill="none" stroke="currentColor" stroke-opacity="0.42" stroke-width="1.4"/>
        <path d="M226,232 Q178,214 134,252 M226,232 Q274,214 318,252" fill="none" stroke="currentColor" stroke-opacity="0.42" stroke-width="1.4"/>
        <path d="M226,288 Q186,272 150,308 M226,288 Q266,272 302,308" fill="none" stroke="currentColor" stroke-opacity="0.42" stroke-width="1.4"/>
        <text x="156" y="204" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600" fill-opacity="0.82" font-family="inherit">Плита А</text>
        <text x="156" y="221" text-anchor="middle" fill="currentColor" font-size="10.5" fill-opacity="0.62" font-family="inherit">левый срез</text>
        <text x="296" y="204" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600" fill-opacity="0.82" font-family="inherit">Плита А*</text>
        <text x="296" y="221" text-anchor="middle" fill="currentColor" font-size="10.5" fill-opacity="0.62" font-family="inherit">зеркальный срез</text>
        <text x="226" y="54" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="600" font-family="inherit">Вертикальный шов (bookmatch)</text>
        <!-- Section view -->
        <text x="488" y="48" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600" font-family="inherit">Разрез светового короба</text>
        <rect x="440" y="70" width="16" height="260" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.2"/>
        <rect x="456" y="70" width="38" height="260" fill="none" stroke="currentColor" stroke-dasharray="4 3"/>
        <rect x="494" y="70" width="8" height="260" fill="var(--accent)" fill-opacity="0.4" stroke="var(--accent)" stroke-width="1"/>
        <rect x="502" y="70" width="14" height="260" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.6"/>
        <text x="526" y="108" fill="currentColor" font-size="11" font-family="inherit">Оникс 20 мм</text>
        <text x="526" y="148" fill="var(--accent)" font-size="11" font-family="inherit">Акрил / рассеиватель</text>
        <text x="526" y="198" fill="currentColor" font-size="11" font-family="inherit">Зазор 60 мм + LED</text>
        <text x="526" y="248" fill="currentColor" font-size="11" font-family="inherit">Несущая рама</text>
        <!-- Dimensions -->
        <line x1="86" y1="358" x2="366" y2="358" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="226" y="378" text-anchor="middle" fill="var(--accent)" font-size="12" font-family="inherit">2800 мм (2 половины по 1400 мм)</text>
        <line x1="60" y1="70" x2="60" y2="330" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="50" y="204" text-anchor="end" fill="var(--accent)" font-size="12" font-family="inherit">2600</text>
      </svg>
    `,
    model3dSvg: ``,
    parts: [
      { key: 'Модель и проект', desc: '3200х2600х20мм', price: 'от 10 000 ₽' },
      { key: 'Камень', desc: 'Два сопряженных слэба (2 половины) полупрозрачного натурального оникса', price: 'от 320 000 ₽' },
      { key: 'Подсветка', desc: 'LED-матрица, рассеиватель и диммер', price: 'от 80 000 ₽' },
      { key: 'Работа цеха', desc: 'Армирование, калибровка стыков', price: 'от 85 000 ₽' },
      { key: 'Доставка и монтаж', desc: 'Бережная доставка, монтаж LED-матрицы, крепление панно', price: 'от 125 000 ₽' }
    ],
    total: 'пример: ~620 000 ₽',
    disclaimer: 'Пример на фото собран из двух зеркальных половин полупрозрачного оникса с диммируемой LED-матрицей. Стоимость зависит от выбранной породы оникса, площади панно и системы подсветки.'
  },
  {
    id: 'case-slab-bio',
    tabLabel: 'Биокамин с линией огня',
    title: 'Линейный биокамин из оникса (развёртка из одного слэба)',
    summary: 'Пристенный биокамин с настенным панно и монолитным подиумом. Все пять граней выкроены из одного слэба с запилом под 45°, поэтому природные полосы камня без разрыва переходят со стены на столешницу, фасад и торцы',
    finishedImg: 'assets/img/modern-onyx-bio.jpg',
    finishedOrient: 'portrait',
    finishedCaption: 'Готовый биокамин из оникса Тайгер с непрерывным переходом рисунка по граням',
    cadCaption: 'Плоская развёртка на одном слэбе: боковые торцы лежат на одной полосе с фасадом (запил 45°)',
    model3dCaption: 'Анимация складывания камина из плоской развёртки одного слэба: вращайте мышкой или двигайте ползунок',
    interactive3d: {
      type: 'slabfold3d',
      interior: 'slabfold',
      slabTex: 'assets/img/slab-fold-tex.jpg'
    },
    cadSvg: `
      <svg class="tech-svg" viewBox="0 0 680 430" role="img" aria-label="Развёртка биокамина из одного слэба: боковые торцы на одной полосе с нижним фасадом">
        <defs>
          <pattern id="gridSlab" width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M 22 0 L 0 0 0 22" fill="none" stroke="currentColor" stroke-opacity="0.08" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="680" height="430" fill="url(#gridSlab)"/>

        <!-- Left: Flat net on 1 slab (2600x1800 mm) -->
        <text x="235" y="34" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="600" font-family="inherit">Плоская развёртка на 1 слэбе (1600×1900 мм)</text>
        <!-- Outer slab boundary -->
        <rect x="40" y="54" width="390" height="286" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1.2" stroke-dasharray="6 4" stroke-opacity="0.5"/>

        <!-- Upper side offcuts (faded dashed) -->
        <rect x="40" y="54" width="72" height="218" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="0.9" stroke-dasharray="4 4" stroke-opacity="0.35"/>
        <text x="76" y="160" text-anchor="middle" fill="currentColor" font-size="9.5" fill-opacity="0.45" font-family="inherit">обрезь</text>
        <rect x="358" y="54" width="72" height="218" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="0.9" stroke-dasharray="4 4" stroke-opacity="0.35"/>
        <text x="394" y="160" text-anchor="middle" fill="currentColor" font-size="9.5" fill-opacity="0.45" font-family="inherit">обрезь</text>

        <!-- Continuous vein guides crossing bottom strip (left end -> front -> right end) & upper panels -->
        <path d="M40,94 Q140,86 240,96 T430,90" fill="none" stroke="#9a6b32" stroke-opacity="0.28" stroke-width="1.2"/>
        <path d="M40,148 Q150,158 260,144 T430,152" fill="none" stroke="#9a6b32" stroke-opacity="0.28" stroke-width="1.2"/>
        <path d="M40,242 Q140,236 240,244 T430,238" fill="none" stroke="#9a6b32" stroke-opacity="0.28" stroke-width="1.2"/>
        <path d="M40,289 Q135,283 235,291 T430,286" fill="none" stroke="#9a6b32" stroke-opacity="0.48" stroke-width="1.5"/>
        <path d="M40,312 Q150,318 260,308 T430,314" fill="none" stroke="#9a6b32" stroke-opacity="0.48" stroke-width="1.5"/>

        <!-- Part 1: Back wall panel (x=112..358, y=64..210) -->
        <rect x="112" y="64" width="246" height="146" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.7"/>
        <text x="235" y="132" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600" font-family="inherit">1. Настенное панно</text>
        <text x="235" y="149" text-anchor="middle" fill="currentColor" font-size="10.5" fill-opacity="0.7" font-family="inherit">1600 × 1250 мм</text>

        <!-- Part 2: Podium deck (x=112..358, y=210..272) -->
        <rect x="112" y="210" width="246" height="62" fill="var(--accent)" fill-opacity="0.08" stroke="currentColor" stroke-width="1.7"/>
        <!-- Burner cutout (1100x180) -->
        <rect x="160" y="227" width="150" height="28" fill="#0f172a" fill-opacity="0.14" stroke="#b42318" stroke-width="1.3" stroke-dasharray="4 3"/>
        <text x="235" y="245" text-anchor="middle" fill="#b42318" font-size="9.5" font-weight="600" font-family="inherit">Вырез под биотопку 1100 мм</text>
        <text x="235" y="221" text-anchor="middle" fill="currentColor" font-size="9.5" fill-opacity="0.75" font-family="inherit">2. Верх подиума (1600×400)</text>

        <!-- BOTTOM CONTINUOUS STRIP: 4. Left End | 3. Front Apron | 5. Right End -->
        <rect x="48" y="272" width="64" height="54" fill="var(--accent)" fill-opacity="0.06" stroke="currentColor" stroke-width="1.7"/>
        <text x="80" y="296" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600" font-family="inherit">4. Торец</text>
        <text x="80" y="311" text-anchor="middle" fill="currentColor" font-size="9" fill-opacity="0.7" font-family="inherit">400×320</text>

        <rect x="112" y="272" width="246" height="54" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.7"/>
        <text x="235" y="296" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="inherit">3. Фасад подиума</text>
        <text x="235" y="312" text-anchor="middle" fill="currentColor" font-size="10" fill-opacity="0.7" font-family="inherit">1600 × 320 мм</text>

        <rect x="358" y="272" width="64" height="54" fill="var(--accent)" fill-opacity="0.06" stroke="currentColor" stroke-width="1.7"/>
        <text x="390" y="296" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600" font-family="inherit">5. Торец</text>
        <text x="390" y="311" text-anchor="middle" fill="currentColor" font-size="9" fill-opacity="0.7" font-family="inherit">400×320</text>

        <!-- Highlighted 45-degree fold lines (Back<->Deck, Deck<->Front, Left<->Front, Right<->Front) -->
        <line x1="112" y1="210" x2="358" y2="210" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/>
        <line x1="112" y1="272" x2="358" y2="272" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/>
        <line x1="112" y1="272" x2="112" y2="326" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/>
        <line x1="358" y1="272" x2="358" y2="326" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/>

        <!-- Bottom note -->
        <text x="235" y="366" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="600" font-family="inherit">Синий пунктир: линии сгиба и запила под 45°</text>
        <text x="235" y="384" text-anchor="middle" fill="currentColor" font-size="10.2" fill-opacity="0.72" font-family="inherit">Торцы вырезаны из одной нижней полосы с фасадом: полосы сходятся по кругу</text>

        <!-- Right: Side section view -->
        <text x="562" y="34" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="600" font-family="inherit">Вид сбоку (разрез)</text>
        <line x1="476" y1="324" x2="646" y2="324" stroke="currentColor" stroke-width="1.3" stroke-opacity="0.65"/>
        <line x1="510" y1="54" x2="510" y2="324" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4" stroke-opacity="0.45"/>
        <rect x="510" y="64" width="12" height="202" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.6"/>
        <rect x="510" y="266" width="84" height="12" fill="var(--accent)" fill-opacity="0.18" stroke="currentColor" stroke-width="1.6"/>
        <rect x="582" y="266" width="12" height="58" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.6"/>
        <line x1="582" y1="266" x2="594" y2="278" stroke="var(--accent)" stroke-width="1.5"/>
        <rect x="536" y="263" width="32" height="11" fill="#b42318" fill-opacity="0.2" stroke="#b42318" stroke-width="1.2"/>
        <line x1="490" y1="64" x2="490" y2="324" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="484" y="198" text-anchor="end" fill="var(--accent)" font-size="11" font-family="inherit">1900</text>
        <line x1="612" y1="266" x2="612" y2="324" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="619" y="299" fill="var(--accent)" font-size="11" font-family="inherit">320</text>
        <line x1="510" y1="348" x2="594" y2="348" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="552" y="366" text-anchor="middle" fill="var(--accent)" font-size="11" font-family="inherit">400 мм</text>
        <text x="552" y="384" text-anchor="middle" fill="currentColor" font-size="10" fill-opacity="0.7" font-family="inherit">запил угла 45°</text>
      </svg>
    `,
    model3dSvg: ``,
    parts: [
      { key: 'Модель и проект', desc: '1600х1900х400мм', price: 'от 10 000 ₽' },
      { key: 'Камень', desc: 'Один крупноформатный слэб оникса Тайгер (20 мм)', price: 'от 165 000 ₽' },
      { key: 'Топка', desc: 'Встраиваемая линейная биогорелка из нержавеющей стали (1100 мм) с жаростойким стеклом', price: 'от 60 000 ₽' },
      { key: 'Работа цеха', desc: 'Раскрой развёртки, запил стыков под 45°, склейка в монолит и полировка', price: 'от 95 000 ₽' },
      { key: 'Доставка и монтаж', desc: 'Бережная доставка, крепление настенного панно, установка подиума и биогорелки', price: 'от 85 000 ₽' }
    ],
    total: 'пример: ~420 000 ₽',
    disclaimer: 'Пример на фото выполнен из одного цельного слэба полосатого оникса Тайгер с переходом рисунка через углы 45°. Точный расчёт зависит от размеров подиума, высоты панно и длины биогорелки.'
  }
];
