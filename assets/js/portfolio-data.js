/* Shared data for the bespoke stone workshop landing templates.
 * All names, prices, and technical numbers in pricing examples are illustrative
 * placeholders to be confirmed with the master before publishing.
 */

window.PORTFOLIO_CATEGORIES = [
  { id: 'all', label: 'Все работы' },
  { id: 'modern', label: 'Современные камины' },
  { id: 'classic', label: 'Классика и резьба' },
  { id: 'onyx', label: 'Оникс с подсветкой' },
  { id: 'wood', label: 'Дровяные камины' },
  { id: 'interior', label: 'Столешницы и ванные' },
  { id: 'outdoor', label: 'Уличные изделия' }
];

window.PORTFOLIO_ITEMS = [
  {
    id: 'nero-monolith',
    title: 'Угловой камин до потолка',
    category: 'modern',
    material: 'Мрамор Nero Marquina',
    details: 'Стеклянная угловая топка, полированный короб в потолок',
    img: 'assets/img/hero-nero-monolith.jpg',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'onyx-tv-fire',
    title: 'Каминная стена с нишей под ТВ',
    category: 'modern',
    material: 'Оникс медовый',
    details: 'Встроенный биокамин, единая раскладка рисунка слэба',
    img: 'assets/img/hero-onyx-fire.jpg',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'country-stair-fire',
    title: 'Пристенный дровяной камин с дровницей',
    category: 'wood',
    material: 'Мрамор Emperador и колотый известняк',
    details: 'Полка под лестницей, живая топка, нижнее хранение дров',
    img: 'assets/img/hero-country-fire.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'onyx-bookmatch-lit',
    title: 'Подсвеченное панно bookmatch',
    category: 'onyx',
    material: 'Натуральный оникс',
    details: 'Зеркальная стыковка четырех плит, равномерная LED-подсветка',
    img: 'assets/img/hero-onyx-lit.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'classic-carved-basket',
    title: 'Классический портал с резьбой',
    category: 'classic',
    material: 'Белый мрамор с серыми жилами',
    details: 'Каннелюры, резные волюты и розетки, чугунная корзина',
    img: 'assets/img/classic-carved-basket.jpg',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'modern-striped-wood',
    title: 'Монолит из полосатого камня',
    category: 'modern',
    material: 'Мрамор и черный гранит',
    details: 'Открытая топка, боковые ниши с дровницами',
    img: 'assets/img/modern-striped-wood.jpg',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'modern-nero-brass',
    title: 'Портал для линейного камина с латунью',
    category: 'modern',
    material: 'Мрамор Nero Marquina и латунная рамка',
    details: 'Низкий силуэт под интерьер с панорамным остеклением',
    img: 'assets/img/modern-nero-brass.jpg',
    aspect: 'wide',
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
    id: 'classic-griffins',
    title: 'Двухъярусный камин с колоннами',
    category: 'classic',
    material: 'Светлый мрамор и цветной гранит',
    details: 'Резные фигуры, барельеф, арочная вставка над порталом',
    img: 'assets/img/classic-griffins.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-tall-white',
    title: 'Высокий камин в неоклассике',
    category: 'classic',
    material: 'Бежевый мрамор',
    details: 'Облицовка короба до карниза, резные кронштейны и центральный медальон',
    img: 'assets/img/classic-tall-white.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-corner-beige',
    title: 'Угловой портал в гостиной',
    category: 'classic',
    material: 'Бежевый мрамор',
    details: 'Вписан в эркерную стену с классическими молдингами',
    img: 'assets/img/classic-corner-beige.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'classic-carved-gold',
    title: 'Портал с резьбой и позолотой',
    category: 'classic',
    material: 'Светлый мрамор Crema',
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
    title: 'Высокий камин с диагональными жилами',
    category: 'classic',
    material: 'Белый мрамор с выраженной графикой',
    details: 'Подгонка рисунка плит по вертикали короба',
    img: 'assets/img/classic-diagonal-tall.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'classic-beige-clean',
    title: 'Лаконичный портал в нише',
    category: 'classic',
    material: 'Светлый мрамор с каннелюрами',
    details: 'Встроенная линия биокамина между шкафами',
    img: 'assets/img/classic-beige-clean.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'modern-nero-finished',
    title: 'Черный портал с внутренней топкой',
    category: 'modern',
    material: 'Мрамор Nero Marquina',
    details: 'Ступенчатое обрамление с контрастными белыми жилами',
    img: 'assets/img/modern-nero-finished.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'modern-white-stepped',
    title: 'Белый портал под телевизором',
    category: 'modern',
    material: 'Белый мрамор и черный камень внутри',
    details: 'Четкая геометрия рамы, встроенный вентканал',
    img: 'assets/img/modern-white-stepped.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'modern-blue-niche',
    title: 'Портал с цветной нишей',
    category: 'modern',
    material: 'Серо-белый мрамор',
    details: 'Компактная установка между двумя буфетами',
    img: 'assets/img/modern-blue-niche.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'modern-onyx-bio',
    title: 'Линейный биокамин из слоистого оникса',
    category: 'modern',
    material: 'Полосатый оникс / травертин',
    details: 'Непрерывный переход рисунка от стены на подиум',
    img: 'assets/img/modern-onyx-bio.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'modern-emperador',
    title: 'Портал со стальной рамкой',
    category: 'modern',
    material: 'Мрамор Emperador Dark',
    details: 'Выгнутый карниз, зеркальное металлическое обрамление',
    img: 'assets/img/modern-emperador.jpg',
    aspect: 'wide',
    featured: false
  },
  {
    id: 'modern-breccia-loft',
    title: 'Прямоугольный портал в лофте',
    category: 'modern',
    material: 'Многоцветный мрамор с охристыми жилами',
    details: 'Совпадение диагональных линий по углам рамы',
    img: 'assets/img/modern-breccia-loft.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'modern-travertine-curved',
    title: 'Радиусный камин до потолка',
    category: 'modern',
    material: 'Травертин и темный мрамор',
    details: 'Гнутая облицовка короба и выступающая топка',
    img: 'assets/img/modern-travertine-curved.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'country-loghouse',
    title: 'Камин в бревенчатом доме',
    category: 'wood',
    material: 'Зеленый змеевик, оникс и мрамор',
    details: 'Широкие боковые скамьи и высокая огнеупорная стена',
    img: 'assets/img/country-loghouse.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'country-rustic',
    title: 'Рустикальный камин с дровницей',
    category: 'wood',
    material: 'Рваный камень и полированный мрамор',
    details: 'Массивная верхняя полка и глубокие боковые банкетки',
    img: 'assets/img/country-rustic.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'onyx-portal-lit',
    title: 'Портал с подсвеченным ониксом',
    category: 'onyx',
    material: 'Светлый мрамор и золотистый оникс',
    details: 'Встроенная мягкая подсветка каменных вставок вокруг топки',
    img: 'assets/img/onyx-portal-lit.jpg',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'onyx-bath-wall',
    title: 'Световой экран над раковиной',
    category: 'onyx',
    material: 'Бело-медовый оникс',
    details: 'Вертикальное панно на всю высоту стены и каменная столешница',
    img: 'assets/img/onyx-bath-wall.jpg',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'panel-black-gold',
    title: 'Декоративное панно в латунной раме',
    category: 'onyx',
    material: 'Черный мрамор с золотыми жилами',
    details: 'Выразительный акцент в прихожей в тон столешнице',
    img: 'assets/img/panel-black-gold.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'panel-breccia',
    title: 'Настенная картина из слэба',
    category: 'onyx',
    material: 'Натуральный мрамор Breccia',
    details: 'Скрытое крепление на стену с направленным светом',
    img: 'assets/img/panel-breccia.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'bath-sahara-onyx',
    title: 'Ванная с панно из оникса',
    category: 'interior',
    material: 'Черный мрамор с золотом, темный травертин и оникс',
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
    material: 'Зеленый и серый мрамор',
    details: 'Вырез под овальную чашу и облицовка стен ванной',
    img: 'assets/img/bath-green-marble.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'kitchen-white-marble',
    title: 'Угловая кухня со столешницей и фартуком',
    category: 'interior',
    material: 'Светлый мрамор',
    details: 'Переход на подоконник и верхняя полочка по стене',
    img: 'assets/img/kitchen-white-marble.jpg',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'shelf-brass-onyx',
    title: 'Стеллаж с каменными полками',
    category: 'interior',
    material: 'Светлый оникс / мрамор и латунь',
    details: 'Комбинация металла, стекла и тонких каменных плит',
    img: 'assets/img/shelf-brass-onyx.jpg',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'outdoor-granite-steps',
    title: 'Уличное крыльцо с гранитными ступенями',
    category: 'outdoor',
    material: 'Красно-коричневый гранит',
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
    tabLabel: 'Резной классический портал',
    title: 'Классический портал с резьбой из белого мрамора',
    summary: 'Ручная сборка на сухую в цехе до выезда на объект. Пример показывает, как резные элементы и ручная полировка влияют на трудоемкость относительно прямой геометрии.',
    finishedImg: 'assets/img/classic-carved-basket.jpg',
    finishedCaption: 'Установленный портал с чугунной корзиной под свечи или дрова',
    workshopImg: 'assets/img/workshop-white-carved.jpg',
    workshopCaption: 'Контрольная сборка аналогичного резного портала в цехе на струбцинах',
    cadCaption: 'Фронтальный чертеж с пропорциями фриза, каннелюр и посадочного проема',
    model3dCaption: 'Хватайте и оттягивайте любую деталь мышкой, либо двигайте курсор по фону, чтобы менять зазор',
    interactive3d: {
      baseSpread: 0.42,
      layers: [
        { id: '01_plita',      group: 'plita',      img: 'assets/img/portal3d/01_plita.png',      dx:  0.00, dy:   3.8, phase: 0.0, amp: 0.28, anchorX: 63.59, anchorY: 79.42, hitPoly: [[15.33, 82.0], [60.33, 73.5], [65.0, 77.5], [64.33, 83.5], [19.67, 92.0], [15.33, 88.0]] },
        { id: '03_kolonna_r',  group: 'kolonny',    img: 'assets/img/portal3d/03_kolonna_r.png',  dx:  4.60, dy:  -0.9, phase: 1.1, amp: 0.40, anchorX: 62.22, anchorY: 54.44, hitPoly: [[48.67, 31.5], [58.67, 29.5], [63.67, 33.5], [63.33, 77.5], [56.0, 79.0], [52.0, 78.5], [48.67, 75.5]] },
        { id: '04_nizh_perem', group: 'nizh_perem', img: 'assets/img/portal3d/04_nizh_perem.png', dx:  2.20, dy:   2.6, phase: 2.0, amp: 0.36, anchorX: 50.75, anchorY: 75.60, hitPoly: [[26.33, 73.0], [48.67, 68.5], [52.33, 72.5], [52.0, 78.5], [30.0, 83.0], [26.33, 79.5]] },
        { id: '05_topka',      group: 'topka',      img: 'assets/img/portal3d/05_topka.png',      dx:  3.80, dy:   2.2, phase: 2.8, amp: 0.46, anchorX: 51.30, anchorY: 56.50, hitPoly: [[26.67, 43.0], [49.0, 39.0], [52.33, 41.5], [52.33, 71.0], [29.0, 75.5], [26.67, 73.0]] },
        { id: '02_kolonna_l',  group: 'kolonny',    img: 'assets/img/portal3d/02_kolonna_l.png',  dx: -4.60, dy:   0.9, phase: 1.1, amp: 0.40, anchorX: 26.59, anchorY: 62.14, hitPoly: [[16.33, 38.0], [26.33, 36.0], [30.0, 39.5], [30.0, 83.0], [28.33, 84.5], [20.67, 86.0], [16.33, 82.0]] },
        { id: '06_verh_perem', group: 'verh_perem', img: 'assets/img/portal3d/06_verh_perem.png', dx:  0.00, dy:  -6.0, phase: 3.7, amp: 0.48, anchorX: 62.22, anchorY: 27.55, hitPoly: [[16.33, 27.5], [59.0, 19.5], [63.33, 23.0], [63.33, 33.5], [51.67, 42.0], [30.0, 46.0], [16.33, 38.0]] },
        { id: '07_polka',      group: 'polka',      img: 'assets/img/portal3d/07_polka.png',      dx:  0.00, dy: -11.8, phase: 4.5, amp: 0.56, anchorX: 63.91, anchorY: 19.97, hitPoly: [[14.67, 23.0], [60.67, 14.0], [65.67, 19.5], [62.67, 23.5], [20.0, 31.5], [15.67, 27.5]] }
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
      <svg class="tech-svg" viewBox="0 0 640 420" role="img" aria-label="Чертеж классического мраморного портала">
        <defs>
          <pattern id="gridClassic" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" stroke-opacity="0.09" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="640" height="420" fill="url(#gridClassic)"/>
        <!-- Floor -->
        <line x1="60" y1="358" x2="580" y2="358" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.65"/>
        <!-- Mantel shelf -->
        <rect x="148" y="88" width="344" height="20" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="2"/>
        <!-- Frieze band -->
        <rect x="168" y="108" width="304" height="42" fill="none" stroke="currentColor" stroke-width="1.6"/>
        <!-- Rosettes -->
        <rect x="180" y="116" width="26" height="26" fill="currentColor" fill-opacity="0.08" stroke="var(--accent)" stroke-width="1.2"/>
        <circle cx="193" cy="129" r="7" fill="none" stroke="var(--accent)" stroke-width="1.1"/>
        <rect x="434" y="116" width="26" height="26" fill="currentColor" fill-opacity="0.08" stroke="var(--accent)" stroke-width="1.2"/>
        <circle cx="447" cy="129" r="7" fill="none" stroke="var(--accent)" stroke-width="1.1"/>
        <!-- Carved center strip -->
        <rect x="224" y="118" width="192" height="22" fill="none" stroke="currentColor" stroke-dasharray="4 3" stroke-opacity="0.65"/>
        <!-- Left & right pilasters -->
        <rect x="170" y="150" width="54" height="184" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.6"/>
        <line x1="184" y1="164" x2="184" y2="320" stroke="currentColor" stroke-opacity="0.5"/>
        <line x1="197" y1="164" x2="197" y2="320" stroke="currentColor" stroke-opacity="0.5"/>
        <line x1="210" y1="164" x2="210" y2="320" stroke="currentColor" stroke-opacity="0.5"/>
        <rect x="416" y="150" width="54" height="184" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.6"/>
        <line x1="430" y1="164" x2="430" y2="320" stroke="currentColor" stroke-opacity="0.5"/>
        <line x1="443" y1="164" x2="443" y2="320" stroke="currentColor" stroke-opacity="0.5"/>
        <line x1="456" y1="164" x2="456" y2="320" stroke="currentColor" stroke-opacity="0.5"/>
        <!-- Opening -->
        <rect x="242" y="172" width="156" height="162" fill="none" stroke="currentColor" stroke-width="1.8"/>
        <rect x="224" y="150" width="192" height="184" fill="none" stroke="currentColor" stroke-width="1"/>
        <!-- Hearth plinth -->
        <rect x="156" y="334" width="328" height="24" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.8"/>
        <!-- Dimensions -->
        <line x1="112" y1="88" x2="112" y2="358" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="102" y="226" text-anchor="end" fill="var(--accent)" font-size="12" font-family="inherit">1120</text>
        <line x1="148" y1="58" x2="492" y2="58" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="320" y="48" text-anchor="middle" fill="var(--accent)" font-size="12" font-family="inherit">1420 мм по полке</text>
        <line x1="242" y1="382" x2="398" y2="382" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="320" y="400" text-anchor="middle" fill="var(--accent)" font-size="12" font-family="inherit">проем 780 × 800 мм</text>
      </svg>
    `,
    model3dSvg: ``,
    parts: [
      { key: 'Модель и проект', desc: 'Согласование профиля карниза, рисунка резьбы и размеров проема', price: 'от 30 000 ₽' },
      { key: 'Камень (Б)', desc: 'Отборные белые мраморные блоки и слэбы для портала и полки', price: 'от 150 000 ₽' },
      { key: 'Топка', desc: 'Дровяная кассета, биотопливный блок или декоративная чугунная корзина', price: 'от 40 000 ₽' },
      { key: 'Работа цеха', desc: 'Фрезеровка каннелюр, ручная резьба, сухая примерка и полировка', price: 'от 175 000 ₽' },
      { key: 'Доставка и монтаж', desc: 'Упаковка резных элементов, доставка и чистовая установка в интерьере', price: 'от 45 000 ₽' }
    ],
    total: 'пример: ~440 000 ₽'
  },
  {
    id: 'case-nero',
    tabLabel: 'Угловой камин до потолка',
    title: 'Угловой камин Nero Marquina с коробом до потолка',
    summary: 'Индивидуальный короб под высоту гостиной 3,1 м с угловой дровяной топкой, вентиляционной решеткой и черным подиумом. Точные цифры ниже приведены как пример структуры расчета.',
    finishedImg: 'assets/img/hero-nero-monolith.jpg',
    finishedCaption: 'Готовый объект на стадии финальной отделки гостиной',
    workshopImg: 'assets/img/delivery-slab-trailer.jpg',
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
    summary: 'Зеркальная раскладка четырех плит полупрозрачного оникса с диммируемой светодиодной матрицей и обслуживаемым узлом крепления. Без ярких пятен и видимых швов.',
    finishedImg: 'assets/img/hero-onyx-lit.jpg',
    finishedCaption: 'Панно с включенной теплой подсветкой в интерьере гостиной',
    workshopImg: 'assets/img/workshop-onyx-portal.jpg',
    workshopCaption: 'Проверка просвета и температуры свечения оникса еще на этапе цеха',
    cadCaption: 'Схема раскладки 4 плит bookmatch и разрез светового короба',
    model3dCaption: 'Послойная 3D-схема: стена, матрица LED, рассеиватель и слэб оникса',
    cadSvg: `
      <svg class="tech-svg" viewBox="0 0 640 420" role="img" aria-label="Чертеж панно из оникса с подсветкой">
        <defs>
          <pattern id="gridOnyx" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" stroke-opacity="0.09" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="640" height="420" fill="url(#gridOnyx)"/>
        <!-- 4 bookmatch slabs -->
        <rect x="86" y="70" width="280" height="260" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="2"/>
        <line x1="226" y1="70" x2="226" y2="330" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="6 4"/>
        <line x1="86" y1="200" x2="366" y2="200" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="6 4"/>
        <!-- Mirrored wave lines -->
        <path d="M226,130 Q180,150 130,115 M226,130 Q272,150 322,115 M226,270 Q180,250 130,285 M226,270 Q272,250 322,285" fill="none" stroke="currentColor" stroke-opacity="0.38" stroke-width="1.3"/>
        <text x="156" y="138" text-anchor="middle" fill="currentColor" font-size="11" fill-opacity="0.7" font-family="inherit">Плита A</text>
        <text x="296" y="138" text-anchor="middle" fill="currentColor" font-size="11" fill-opacity="0.7" font-family="inherit">Плита A*</text>
        <text x="156" y="276" text-anchor="middle" fill="currentColor" font-size="11" fill-opacity="0.7" font-family="inherit">Плита B</text>
        <text x="296" y="276" text-anchor="middle" fill="currentColor" font-size="11" fill-opacity="0.7" font-family="inherit">Плита B*</text>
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
        <text x="226" y="378" text-anchor="middle" fill="var(--accent)" font-size="12" font-family="inherit">2800 мм (раскладка бабочка)</text>
        <line x1="60" y1="70" x2="60" y2="330" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="50" y="204" text-anchor="end" fill="var(--accent)" font-size="12" font-family="inherit">2600</text>
      </svg>
    `,
    model3dSvg: `
      <svg class="tech-svg" viewBox="0 0 640 420" role="img" aria-label="Послойная 3D-схема подсветки оникса">
        <defs>
          <pattern id="isoGridOnyx" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="currentColor" fill-opacity="0.16"/>
          </pattern>
        </defs>
        <rect width="640" height="420" fill="url(#isoGridOnyx)"/>
        <!-- Layer 1: aluminum frame -->
        <polygon points="150,92 260,136 260,318 150,274" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.6"/>
        <!-- Layer 2: LED matrix -->
        <polygon points="218,108 328,152 328,334 218,290" fill="var(--accent)" fill-opacity="0.12" stroke="var(--accent)" stroke-width="1.4"/>
        <line x1="242" y1="128" x2="242" y2="296" stroke="var(--accent)" stroke-opacity="0.7" stroke-width="2" stroke-dasharray="4 8"/>
        <line x1="274" y1="141" x2="274" y2="309" stroke="var(--accent)" stroke-opacity="0.7" stroke-width="2" stroke-dasharray="4 8"/>
        <line x1="306" y1="154" x2="306" y2="322" stroke="var(--accent)" stroke-opacity="0.7" stroke-width="2" stroke-dasharray="4 8"/>
        <!-- Layer 3: Onyx slab bookmatch -->
        <polygon points="292,126 410,174 410,356 292,308" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2"/>
        <line x1="351" y1="150" x2="351" y2="332" stroke="currentColor" stroke-dasharray="4 3" stroke-opacity="0.6"/>
        <line x1="292" y1="217" x2="410" y2="265" stroke="currentColor" stroke-dasharray="4 3" stroke-opacity="0.6"/>
        <!-- Callouts -->
        <line x1="176" y1="92" x2="128" y2="70" stroke="currentColor" stroke-width="1"/>
        <text x="122" y="74" text-anchor="end" fill="currentColor" font-size="11.5" font-family="inherit">1. Каркас</text>
        <line x1="272" y1="126" x2="310" y2="70" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="318" y="74" fill="var(--accent)" font-size="11.5" font-family="inherit">2. LED-матрица</text>
        <line x1="406" y1="218" x2="458" y2="218" stroke="currentColor" stroke-width="1.2"/>
        <text x="466" y="214" fill="currentColor" font-size="11.5" font-family="inherit">3. Плиты оникса</text>
        <text x="466" y="232" fill="currentColor" fill-opacity="0.7" font-size="11" font-family="inherit">Подгонка рисунка</text>
        <text x="466" y="248" fill="currentColor" fill-opacity="0.7" font-size="11" font-family="inherit">в одну линию</text>
      </svg>
    `,
    parts: [
      { key: 'Модель и проект', desc: 'Отбор слэбов bookmatch, световой расчет и схема доступа к блокам питания', price: 'от 35 000 ₽' },
      { key: 'Камень (Б)', desc: 'Четыре сопряженных слэба полупрозрачного натурального оникса', price: 'от 360 000 ₽' },
      { key: 'Топка или подсветка', desc: 'Для панно: LED-матрица, рассеиватель и диммер (при встройке очага: биотопливный блок)', price: 'от 60 000 ₽' },
      { key: 'Работа цеха', desc: 'Армирование, калибровка стыков, сборка рамы и тест свечения', price: 'от 130 000 ₽' },
      { key: 'Доставка и монтаж', desc: 'Бережная доставка, навеска слэбов и подключение электрики', price: 'от 95 000 ₽' }
    ],
    total: 'пример: ~680 000 ₽'
  }
];
