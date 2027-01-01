/* Shared data for the bespoke stone workshop landing templates.
 * All names, prices, and technical numbers in pricing examples are illustrative
 * placeholders to be confirmed with the master before publishing.
 */

window.PORTFOLIO_CATEGORIES = [
  { id: 'all', label: 'Все работы' },
  { id: 'modern', label: 'Современные камины' },
  { id: 'classic', label: 'Классические камины' },
  { id: 'wood', label: 'Дровяные камины' },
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
    title: 'Угловой камин (высота 3м)',
    category: 'modern',
    material: 'Мрамор (Неро Марквина)',
    details: 'Стеклянная угловая топка, полированный короб в потолок',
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
    category: 'classic',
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
    category: 'wood',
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
    img: 'assets/img/onyx-portal-lit.jpg',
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
      baseSpread: 0.42,
      layers: [
        { id: '01_plita',      group: 'plita',      img: 'assets/img/portal3d/01_plita.png',      dx:  0.00, dy:   4.2, phase: 0.0, amp: 0.28, anchorX: 63.43, anchorY: 79.04, hitPoly: [[15.0, 81.5], [60.0, 73.0], [65.0, 77.5], [64.0, 83.0], [20.33, 91.5], [15.67, 87.0]] },
        { id: '03_kolonna_r',  group: 'kolonny',    img: 'assets/img/portal3d/03_kolonna_r.png',  dx:  4.60, dy:  -0.9, phase: 1.1, amp: 0.40, anchorX: 61.96, anchorY: 52.63, hitPoly: [[49.67, 28.0], [58.33, 26.0], [63.0, 30.5], [63.67, 77.5], [56.33, 78.5], [53.33, 78.0], [49.67, 74.5]] },
        { id: '04_nizh_perem', group: 'nizh_perem', img: 'assets/img/portal3d/04_nizh_perem.png', dx:  2.40, dy:   3.0, phase: 2.0, amp: 0.36, anchorX: 51.53, anchorY: 75.07, hitPoly: [[25.33, 72.5], [49.67, 67.5], [53.67, 71.5], [53.67, 78.0], [29.0, 83.0], [25.33, 79.5]] },
        { id: '05_topka',      group: 'topka',      img: 'assets/img/portal3d/05_topka.png',      dx:  3.90, dy:   2.4, phase: 2.8, amp: 0.46, anchorX: 51.95, anchorY: 54.33, hitPoly: [[25.33, 40.0], [49.67, 35.0], [53.33, 38.0], [53.0, 70.5], [28.33, 75.0], [25.33, 72.0]] },
        { id: '02_kolonna_l',  group: 'kolonny',    img: 'assets/img/portal3d/02_kolonna_l.png',  dx: -4.60, dy:   0.9, phase: 1.1, amp: 0.40, anchorX: 25.71, anchorY: 60.51, hitPoly: [[16.33, 34.5], [25.0, 32.5], [29.0, 36.0], [29.0, 83.0], [28.0, 84.5], [20.0, 85.0], [16.33, 81.0]] },
        { id: '06_verh_perem', group: 'verh_perem', img: 'assets/img/portal3d/06_verh_perem.png', dx:  0.00, dy:  -6.4, phase: 3.7, amp: 0.48, anchorX: 61.96, anchorY: 24.78, hitPoly: [[16.33, 26.0], [58.33, 17.5], [63.0, 22.0], [63.33, 30.5], [53.67, 38.5], [29.0, 43.0], [20.0, 38.0], [16.0, 34.0]] },
        { id: '07_polka',      group: 'polka',      img: 'assets/img/portal3d/07_polka.png',      dx:  0.00, dy: -11.8, phase: 4.5, amp: 0.56, anchorX: 63.40, anchorY: 19.77, hitPoly: [[15.67, 23.5], [59.33, 15.0], [64.33, 19.5], [63.33, 22.0], [20.67, 30.0], [15.67, 25.0]] }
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
      { key: 'Модель и чертеж', desc: '1200х1100х300 мм', price: 'от 15 000 ₽' },
      { key: 'Камень', desc: 'Мрамор Крема Нова (Турция)', price: 'от 50 000 ₽' },
      { key: 'Топка', desc: 'Стальной очаг и биогорелка (РФ, Китай)', price: 'от 40 000 ₽' },
      { key: 'Работа цеха', desc: 'Изготовление и сборка "в сухую"', price: 'от 55 000 ₽' },
      { key: 'Доставка и монтаж', desc: 'Доставка деталей портала, монтаж-склейка', price: 'от 35 000 ₽' }
    ],
    total: 'от 195 000 ₽'
  },
  {
    id: 'case-nero',
    tabLabel: 'Угловой камин до потолка',
    title: 'Угловой камин Nero Marquina с коробом до потолка',
    summary: 'Индивидуальный короб под высоту гостиной 3,1 м с угловой дровяной топкой, вентиляционной решеткой и черным подиумом. Точные цифры ниже приведены как пример структуры расчета.',
    finishedImg: 'assets/img/hero-nero-monolith.jpg',
    finishedOrient: 'portrait',
    finishedCaption: 'Готовый объект на стадии финальной отделки гостиной',
    workshopImg: 'assets/img/delivery-slab-trailer.jpg',
    workshopOrient: 'landscape',
    workshopCaption: 'Собственная доставка цельных слэбов на пирамиде до цеха и объекта',
    cadCaption: 'Чертеж фасада и бокового узла с привязкой к вентрешетке и углу топки',
    model3dCaption: 'Аксонометрическая 3D-схема раскроя облицовки вокруг угловой кассеты',
    cadSvg: `
      <svg class="tech-svg" viewBox="0 0 640 420" role="img" aria-label="Чертеж углового камина Nero Marquina">
        <defs>
          <pattern id="gridNero" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" stroke-opacity="0.09" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="640" height="420" fill="url(#gridNero)"/>
        <!-- Floor and ceiling lines -->
        <line x1="40" y1="362" x2="600" y2="362" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.7"/>
        <line x1="40" y1="54" x2="600" y2="54" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" stroke-opacity="0.45"/>
        <!-- Front elevation -->
        <rect x="118" y="54" width="144" height="202" fill="none" stroke="currentColor" stroke-width="2"/>
        <line x1="118" y1="126" x2="262" y2="126" stroke="currentColor" stroke-width="1" stroke-opacity="0.5"/>
        <line x1="118" y1="202" x2="262" y2="202" stroke="currentColor" stroke-width="1" stroke-opacity="0.5"/>
        <!-- Air vent -->
        <rect x="142" y="92" width="96" height="10" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.2"/>
        <!-- Firebox corner -->
        <rect x="118" y="256" width="144" height="72" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5"/>
        <rect x="118" y="262" width="112" height="62" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/>
        <!-- Base plinth -->
        <rect x="108" y="328" width="164" height="34" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.8"/>
        <!-- Side elevation -->
        <rect x="372" y="54" width="106" height="202" fill="none" stroke="currentColor" stroke-width="2"/>
        <line x1="372" y1="126" x2="478" y2="126" stroke="currentColor" stroke-width="1" stroke-opacity="0.5"/>
        <line x1="372" y1="202" x2="478" y2="202" stroke="currentColor" stroke-width="1" stroke-opacity="0.5"/>
        <rect x="372" y="256" width="106" height="72" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5"/>
        <rect x="364" y="328" width="122" height="34" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.8"/>
        <!-- Dimension lines -->
        <line x1="74" y1="54" x2="74" y2="362" stroke="var(--accent)" stroke-width="1.3"/>
        <line x1="68" y1="54" x2="80" y2="54" stroke="var(--accent)" stroke-width="1.3"/>
        <line x1="68" y1="362" x2="80" y2="362" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="64" y="212" text-anchor="end" fill="var(--accent)" font-size="12" font-family="inherit">3100</text>
        <line x1="118" y1="386" x2="262" y2="386" stroke="var(--accent)" stroke-width="1.3"/>
        <line x1="118" y1="380" x2="118" y2="392" stroke="var(--accent)" stroke-width="1.3"/>
        <line x1="262" y1="380" x2="262" y2="392" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="190" y="405" text-anchor="middle" fill="var(--accent)" font-size="12" font-family="inherit">980 мм</text>
        <line x1="372" y1="386" x2="478" y2="386" stroke="var(--accent)" stroke-width="1.3"/>
        <line x1="372" y1="380" x2="372" y2="392" stroke="var(--accent)" stroke-width="1.3"/>
        <line x1="478" y1="380" x2="478" y2="392" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="425" y="405" text-anchor="middle" fill="var(--accent)" font-size="12" font-family="inherit">720 мм</text>
        <!-- Labels -->
        <text x="190" y="38" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600" font-family="inherit">Фасад</text>
        <text x="425" y="38" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600" font-family="inherit">Боковой вид</text>
        <text x="500" y="99" fill="currentColor" fill-opacity="0.75" font-size="11" font-family="inherit">Вентрешетка</text>
        <text x="500" y="294" fill="currentColor" fill-opacity="0.75" font-size="11" font-family="inherit">Угловое стекло</text>
        <text x="500" y="348" fill="currentColor" fill-opacity="0.75" font-size="11" font-family="inherit">Подиум, запил 45°</text>
      </svg>
    `,
    model3dSvg: `
      <svg class="tech-svg" viewBox="0 0 640 420" role="img" aria-label="3D-схема углового камина Nero Marquina">
        <defs>
          <pattern id="isoGridNero" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="currentColor" fill-opacity="0.16"/>
          </pattern>
        </defs>
        <rect width="640" height="420" fill="url(#isoGridNero)"/>
        <!-- Shadow on floor -->
        <polygon points="210,348 310,394 452,334 352,292" fill="currentColor" fill-opacity="0.09"/>
        <!-- Upper monolith box left face -->
        <polygon points="240,62 324,102 324,256 240,214" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.8"/>
        <!-- Upper monolith box front-right face -->
        <polygon points="324,102 416,64 416,216 324,256" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.8"/>
        <!-- Top cap -->
        <polygon points="240,62 332,26 416,64 324,102" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.6"/>
        <!-- Seam lines for slab layout -->
        <line x1="240" y1="138" x2="324" y2="178" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
        <line x1="324" y1="178" x2="416" y2="140" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
        <!-- Vent slot -->
        <polygon points="338,118 402,92 402,101 338,127" fill="var(--accent)" fill-opacity="0.7" stroke="currentColor" stroke-width="1"/>
        <!-- Corner glass firebox -->
        <polygon points="248,218 320,254 320,312 248,274" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="1.6"/>
        <polygon points="320,254 398,220 398,278 320,312" fill="var(--accent)" fill-opacity="0.08" stroke="var(--accent)" stroke-width="1.6"/>
        <!-- Inner hearth hint -->
        <polygon points="282,258 318,276 318,300 282,282" fill="currentColor" fill-opacity="0.22"/>
        <!-- Base plinth -->
        <polygon points="232,282 326,328 326,366 232,318" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.8"/>
        <polygon points="326,328 424,284 424,322 326,366" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.8"/>
        <polygon points="232,282 326,328 424,284 330,242" fill="none" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.5"/>
        <!-- Callout lines -->
        <line x1="238" y1="100" x2="178" y2="86" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="172" y="90" text-anchor="end" fill="currentColor" font-size="11.5" font-family="inherit">Короб из 20 мм слэбов</text>
        <line x1="406" y1="94" x2="462" y2="82" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="470" y="86" fill="currentColor" font-size="11.5" font-family="inherit">Конвекционная щель</text>
        <line x1="400" y1="246" x2="462" y2="236" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="470" y="240" fill="currentColor" font-size="11.5" font-family="inherit">Стык под 45° без накладок</text>
        <line x1="426" y1="316" x2="462" y2="322" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="470" y="326" fill="currentColor" font-size="11.5" font-family="inherit">Подиум с усиленным каркасом</text>
      </svg>
    `,
    parts: [
      { key: 'Модель и проект', desc: 'Замер, раскладка жил Nero Marquina, чертеж и 3D-модель под высоту потолка', price: 'от 25 000 ₽' },
      { key: 'Камень (Б)', desc: 'Слэбы натурального мрамора Nero Marquina и теплоизоляционная основа', price: 'от 220 000 ₽' },
      { key: 'Топка', desc: 'Угловая дровяная кассета с подъемным стеклом и вентрешетками (или биокамин)', price: 'от 160 000 ₽' },
      { key: 'Работа цеха', desc: 'Раскрой на станке, запил всех наружных углов под 45°, полировка кромок', price: 'от 145 000 ₽' },
      { key: 'Доставка и монтаж', desc: 'Перевозка слэбов на пирамиде, подъем, сборка короба и примыканий на объекте', price: 'от 85 000 ₽' }
    ],
    total: 'пример: ~635 000 ₽'
  },
  {
    id: 'case-onyx',
    tabLabel: 'Панно из оникса с подсветкой',
    title: 'Панно из оникса bookmatch с равномерной подсветкой',
    summary: 'Зеркальная раскладка двух половин полупрозрачного оникса с одним вертикальным швом по центру, диммируемой LED-матрицей и обслуживаемым креплением. Рисунок сходится «бабочкой» за счет полировки соседних сторон одного распила блока.',
    finishedImg: 'assets/img/hero-onyx-lit.jpg',
    finishedOrient: 'landscape',
    finishedCaption: 'Панно с включенной теплой подсветкой в интерьере гостиной',
    workshopImg: 'assets/img/workshop-onyx-portal.jpg',
    workshopOrient: 'landscape',
    workshopCaption: 'Проверка просвета и температуры свечения оникса еще на этапе цеха',
    cadCaption: 'Схема раскладки 2 половин bookmatch (вертикальный шов) и разрез светового короба',
    model3dCaption: 'Анимация bookmatch: два соседних среза блока камня полируются и разворачиваются «книжкой». Вращайте мышкой или двигайте ползунок',
    interactive3d: {
      type: 'bookmatch3d',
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
      { key: 'Модель и проект', desc: 'Отбор слэбов bookmatch, световой расчет и схема доступа к блокам питания', price: 'от 35 000 ₽' },
      { key: 'Камень (Б)', desc: 'Два сопряженных слэба (2 половины) полупрозрачного натурального оникса из одного блока', price: 'от 360 000 ₽' },
      { key: 'Топка или подсветка', desc: 'Для панно: LED-матрица, рассеиватель и диммер (при встройке очага: биотопливный блок)', price: 'от 60 000 ₽' },
      { key: 'Работа цеха', desc: 'Армирование, калибровка стыков, сборка рамы и тест свечения', price: 'от 130 000 ₽' },
      { key: 'Доставка и монтаж', desc: 'Бережная доставка, навеска слэбов и подключение электрики', price: 'от 95 000 ₽' }
    ],
    total: 'пример: ~680 000 ₽'
  },
  {
    id: 'case-slab-bio',
    tabLabel: 'Биокамин из одного слэба',
    title: 'Линейный биокамин из полосатого оникса (развёртка из одного слэба)',
    summary: 'Пристенный биокамин с настенным панно и монолитным подиумом. Все пять граней выкроены из одного слэба с запилом под 45°, поэтому природные полосы камня без разрыва переходят со стены на столешницу, фасад и торцы.',
    finishedImg: 'assets/img/modern-onyx-bio.jpg',
    finishedOrient: 'portrait',
    finishedCaption: 'Готовый биокамин из полосатого оникса Тайгер с непрерывным переходом рисунка по граням',
    workshopImg: 'assets/img/master-bookmatch.jpg',
    workshopOrient: 'landscape',
    workshopCaption: 'Подгонка рисунка слэбов по углам и контрольный монтаж на объекте',
    cadCaption: 'Плоская развёртка деталей на одном слэбе (запил 45°) и основные габариты камина',
    model3dCaption: 'Анимация складывания камина из плоской развёртки одного слэба: вращайте мышкой или двигайте ползунок',
    interactive3d: {
      type: 'slabfold3d',
      slabTex: 'assets/img/slab-fold-tex.jpg'
    },
    cadSvg: `
      <svg class="tech-svg" viewBox="0 0 680 430" role="img" aria-label="Развёртка биокамина из одного слэба с запилом 45 градусов">
        <defs>
          <pattern id="gridSlab" width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M 22 0 L 0 0 0 22" fill="none" stroke="currentColor" stroke-opacity="0.08" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="680" height="430" fill="url(#gridSlab)"/>

        <!-- Left: Flat net on 1 slab (2600x1800 mm) -->
        <text x="235" y="34" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="600" font-family="inherit">Плоская развёртка на 1 слэбе (2600×1800 мм)</text>
        <!-- Outer slab boundary -->
        <rect x="40" y="54" width="390" height="286" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.2" stroke-dasharray="6 4" stroke-opacity="0.5"/>

        <!-- Continuous vein guides crossing all seams -->
        <path d="M40,94 Q140,86 240,96 T430,90" fill="none" stroke="#9a6b32" stroke-opacity="0.32" stroke-width="1.2"/>
        <path d="M40,148 Q150,158 260,144 T430,152" fill="none" stroke="#9a6b32" stroke-opacity="0.32" stroke-width="1.2"/>
        <path d="M40,218 Q135,212 235,222 T430,214" fill="none" stroke="#9a6b32" stroke-opacity="0.38" stroke-width="1.3"/>
        <path d="M40,248 Q150,256 260,244 T430,250" fill="none" stroke="#9a6b32" stroke-opacity="0.38" stroke-width="1.3"/>
        <path d="M40,296 Q140,288 240,298 T430,292" fill="none" stroke="#9a6b32" stroke-opacity="0.32" stroke-width="1.2"/>

        <!-- Part 1: Back wall panel (1500x1250 -> x=112..358, y=64..210) -->
        <rect x="112" y="64" width="246" height="146" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.7"/>
        <text x="235" y="132" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600" font-family="inherit">1. Настенное панно</text>
        <text x="235" y="149" text-anchor="middle" fill="currentColor" font-size="10.5" fill-opacity="0.7" font-family="inherit">1500 × 1250 мм</text>

        <!-- Part 2: Podium deck (1500x420 -> x=112..358, y=210..272) -->
        <rect x="112" y="210" width="246" height="62" fill="var(--accent)" fill-opacity="0.08" stroke="currentColor" stroke-width="1.7"/>
        <!-- Burner cutout (900x180) -->
        <rect x="166" y="227" width="138" height="28" fill="#0f172a" fill-opacity="0.14" stroke="#b42318" stroke-width="1.3" stroke-dasharray="4 3"/>
        <text x="235" y="245" text-anchor="middle" fill="#b42318" font-size="9.5" font-weight="600" font-family="inherit">Вырез под биотопку 900×180</text>
        <text x="235" y="221" text-anchor="middle" fill="currentColor" font-size="9.5" fill-opacity="0.75" font-family="inherit">2. Верх подиума (1500×420)</text>

        <!-- Part 3: Front apron (1500x320 -> x=112..358, y=272..324) -->
        <rect x="112" y="272" width="246" height="52" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.7"/>
        <text x="235" y="295" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" font-family="inherit">3. Фасад подиума</text>
        <text x="235" y="311" text-anchor="middle" fill="currentColor" font-size="10" fill-opacity="0.7" font-family="inherit">1500 × 320 мм</text>

        <!-- Part 4: Left end (420x320 -> x=58..112, y=210..272) -->
        <rect x="58" y="210" width="54" height="62" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.7"/>
        <text x="85" y="237" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600" font-family="inherit">4. Торец</text>
        <text x="85" y="252" text-anchor="middle" fill="currentColor" font-size="9" fill-opacity="0.7" font-family="inherit">420×320</text>

        <!-- Part 5: Right end (420x320 -> x=358..412, y=210..272) -->
        <rect x="358" y="210" width="54" height="62" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.7"/>
        <text x="385" y="237" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600" font-family="inherit">5. Торец</text>
        <text x="385" y="252" text-anchor="middle" fill="currentColor" font-size="9" fill-opacity="0.7" font-family="inherit">420×320</text>

        <!-- Highlighted 45-degree fold lines -->
        <line x1="112" y1="210" x2="358" y2="210" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/>
        <line x1="112" y1="272" x2="358" y2="272" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/>
        <line x1="112" y1="210" x2="112" y2="272" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/>
        <line x1="358" y1="210" x2="358" y2="272" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/>

        <!-- Bottom note -->
        <text x="235" y="366" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="600" font-family="inherit">Синий пунктир: линии сгиба и запила под 45°</text>
        <text x="235" y="384" text-anchor="middle" fill="currentColor" font-size="10.5" fill-opacity="0.72" font-family="inherit">Все 5 граней стыкуются в точном продолжении полос камня</text>

        <!-- Right: Side section view -->
        <text x="562" y="34" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="600" font-family="inherit">Вид сбоку (разрез)</text>
        <!-- Floor line -->
        <line x1="476" y1="324" x2="646" y2="324" stroke="currentColor" stroke-width="1.3" stroke-opacity="0.65"/>
        <!-- Wall line -->
        <line x1="510" y1="54" x2="510" y2="324" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4" stroke-opacity="0.45"/>
        <!-- Back slab -->
        <rect x="510" y="64" width="12" height="202" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.6"/>
        <!-- Podium top slab -->
        <rect x="510" y="266" width="84" height="12" fill="var(--accent)" fill-opacity="0.18" stroke="currentColor" stroke-width="1.6"/>
        <!-- Podium front slab -->
        <rect x="582" y="266" width="12" height="58" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.6"/>
        <!-- Miter 45 corner markers -->
        <line x1="582" y1="266" x2="594" y2="278" stroke="var(--accent)" stroke-width="1.5"/>
        <!-- Burner inset -->
        <rect x="536" y="263" width="32" height="11" fill="#b42318" fill-opacity="0.2" stroke="#b42318" stroke-width="1.2"/>
        <!-- Side dimensions -->
        <line x1="490" y1="64" x2="490" y2="324" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="484" y="198" text-anchor="end" fill="var(--accent)" font-size="11" font-family="inherit">1570</text>
        <line x1="612" y1="266" x2="612" y2="324" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="619" y="299" fill="var(--accent)" font-size="11" font-family="inherit">320</text>
        <line x1="510" y1="348" x2="594" y2="348" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="552" y="366" text-anchor="middle" fill="var(--accent)" font-size="11" font-family="inherit">420 мм</text>
        <text x="552" y="384" text-anchor="middle" fill="currentColor" font-size="10" fill-opacity="0.7" font-family="inherit">запил угла 45°</text>
      </svg>
    `,
    model3dSvg: ``,
    parts: [
      { key: 'Модель и проект', desc: 'Замер, карта раскроя одного слэба под переход полос, чертеж и 3D-развёртка', price: 'от 25 000 ₽' },
      { key: 'Камень (Б)', desc: 'Один крупноформатный слэб полосатого оникса Тайгер (20 мм) и несущая основа подиума', price: 'от 165 000 ₽' },
      { key: 'Топка', desc: 'Встраиваемая линейная биогорелка из нержавеющей стали (900 мм) с защитным стеклом', price: 'от 65 000 ₽' },
      { key: 'Работа цеха', desc: 'Прецизионный раскрой развёртки, запил стыков под 45°, склейка в монолит и полировка', price: 'от 115 000 ₽' },
      { key: 'Доставка и монтаж', desc: 'Бережная доставка, навеска настенного панно, установка подиума и биогорелки', price: 'от 60 000 ₽' }
    ],
    total: 'пример: ~430 000 ₽'
  }
];
