{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const C = { red: '#c4122f', ink: '#1f151b', gold: '#e09a1c', yolk: '#f6c838', milk: '#7fb0e0', sugar: '#f08ba0', nut: '#9a5a26', plum: '#5b2246', choc: '#4a2412', green: '#4f9a35', apple: '#a8cf45', white: '#e9ded0', blue: '#1d4e9e' };

/* ---------- страви ---------- */
// продукт: [кількість (число або [від, до]), одиниця, назва, нитка]
const D = {
 zirka: { name: 'Різдвяна зірка з маком', short: 'Зірка', f: '#60040c', g: 'linear-gradient(#540108,#5a020a 25%,#5e030c 50%,#63040d 75%,#60040c)', gm: '#5d010a', top: '#540108', o: '#fff', thread: '#c4122f', sugar: 125, tag: 'Дріжджове тісто заплітають у вісім променів. Таку саму зірку несуть попереду колядників.',
  lead: 'Шістнадцять смужок тіста попарно сплітаються у вісім променів. Потягніть повзунок і спечіть її самі.',
  ctl: ['Спекти зірку', 'сире тісто', 'з печі'], pic: ['koliada', 'Колядники зі світною восьмикутною зіркою йдуть засніженим селом до хати', []],
  h: 'Восьмикутна, як у колядників',
  tale: ['Колядники приходять до хати із зіркою. Вона велика, восьмикутна, яскрава, закріплена на держаку й часто обертається. Ця зірка нагадує про Вифлеємську зорю, яка привела волхвів до новонародженого Ісуса.', 'Наша зірка теж має вісім променів, тільки її можна розламати й роздати. Кожному по променю, і ніхто не лишиться без свята.', 'Плетена здоба для Степанівки своя: булка-плетінка була фірмовою випічкою пекарні при цукровому заводі. А мак у начинці прийшов із куті, головної страви Святвечора.'],
  code: 'Вісім червоних променів, чорні зерна маку всередині, по краях золоте тісто.',
  ing: [['Тісто', [[250, 'мл', 'тепле молоко', 'milk'], [8, 'г', 'сухі дріжджі (або 20 г свіжих)', 'gold'], [[450, 500], 'г', 'борошно', 'gold'], [2, 'шт.', 'яйця', 'yolk'], [100, 'г', 'цукор', 'sugar'], [1, 'пакетик', 'ванільний цукор', 'sugar'], [70, 'г', 'вершкове масло', 'yolk'], [0, 'дрібка', 'сіль', 'milk']]], ['Начинка', [[500, 'г', 'макова начинка', 'ink'], [0, 'за потреби', 'яєчний білок, якщо начинка густа', 'yolk']]], ['Верх', [[1, 'шт.', 'яйце для змащування', 'yolk'], [100, 'мл', 'вода для сиропу', 'milk'], [25, 'г', 'цукор для сиропу', 'sugar']]]],
  how: [['Замісіть тісто', 'У теплому молоці розчиніть дріжджі та цукор. Додайте яйця, ванільний цукор, сіль і розтоплене масло. Поступово всипте борошно.'], ['Дайте підійти', 'М\'яке еластичне тісто накрийте й лишіть у теплі приблизно на 1,5 години.'], ['Складіть шари', 'Поділіть тісто на 4 частини й розкачайте в однакові кола. Перекладіть їх маковою начинкою: тісто, мак, тісто, мак, тісто, мак, тісто.'], ['Наріжте промені', 'Поставте в центр склянку, щоб позначити середину. Від її краю розріжте коло на 16 смужок.'], ['Заплетіть', 'Беріть по дві сусідні смужки, двічі закрутіть їх у протилежні боки та з\'єднайте кінчики.'], ['Спечіть', 'Накрийте рушником на 20 хвилин, змастіть збитим яйцем. Печіть за 180 °C приблизно 20–25 хвилин, до золотої скоринки.'], ['Додайте блиску', 'За бажанням закип\'ятіть воду з цукром і змастіть теплу зірку сиропом.']],
  good: ['Мак дуже багатий на кальцій, потрібний кісткам і зубам.', 'Промені легко відламати рівними порціями, тож ділитися просто.', 'Своя випічка: ви знаєте кожен продукт у ній.'],
  easy: ['Третину борошна замініть цільнозерновим.', 'Не мастіть сиропом: зірка й так блищить від яйця. Мінус 25 г цукру.', 'Зваріть макову начинку самі, з ложкою меду замість цукру.', 'Порція: один промінь.'],
  all: 'пшениця (глютен), молоко, яйця.' },

 nalysnyky: { name: 'Налисники з трьома начинками', short: 'Налисники', f: '#0e2958', g: 'linear-gradient(#0e2a5a,#102b5b 50%,#0e2958)', gm: '#062250', top: '#0e2a5a', o: '#fff', thread: '#1d4e9e', sugar: 140, tag: 'Сир, вишня й мак під одним млинцем, як села однієї громади.',
  lead: 'Сир, вишня й мак загорнуті так, що на зрізі видно всі три. Тонкий млинець, багато начинки.',
  pic: ['nalysnyky-2', 'Млинець із сиром і вишнею перед згортанням, поруч млинець з маком', [[24, 23, 'Сир'], [43, 24, 'Вишня'], [60.5, 26, 'Мак'], [28, 93, 'Згортаємо до середини'], [74, 60, 'Обіймаємо маком']]],
  h: 'Троє під одним дахом',
  tale: ['Різдво в Україні родинне. Хто поїхав учитися, хто переїхав, хто створив свою сім\'ю, усі мають зібратися в батьківській хаті.', 'Так зібрані й ці налисники. Біла начинка, як вибілена хата. Червона, як вишня під вікном. Чорна, як мак зі святвечірньої куті. Спершу загортають сир і вишню, а тоді обіймають їх ще одним млинцем, з маком.', 'Степанівська громада теж так складена: одне селище й сімнадцять сіл. Кожне має свою вдачу, а тримаються разом.'],
  code: 'Три нитки йдуть одна за одною по колу: біло-блакитна для сиру, червона для вишні, чорна для маку. Довкола золотий млинець.',
  ing: [['Млинці, 12–15 штук', [[2, 'шт.', 'яйця', 'yolk'], [500, 'мл', 'молоко (або 400 мл молока та 100 мл окропу)', 'milk'], [2, 'ст. л.', 'цукор', 'sugar'], [180, 'г', 'борошно', 'gold'], [30, 'мл', 'олія або розтоплене масло', 'yolk'], [0, 'дрібка', 'сіль', 'milk']]], ['Вишнева начинка', [[300, 'г', 'заморожена вишня', 'red'], [[1, 2], 'ст. л.', 'цукор', 'sugar'], [1, 'ст. л. з гіркою', 'кукурудзяний крохмаль', 'gold']]], ['Сирна начинка', [[300, 'г', 'кисломолочний сир', 'milk'], [2, 'ст. л.', 'цукрова пудра', 'sugar'], [[1, 2], 'ст. л.', 'сметана', 'milk']]], ['Макова начинка', [[0, 'готова', 'макова начинка', 'ink']]]],
  how: [['Почніть тісто', 'До яєць додайте цукор, сіль і половину молока. Всипте борошно й замісіть густе однорідне тісто без грудочок.'], ['Розведіть', 'Влийте решту молока, а тоді, постійно помішуючи, окріп. Наприкінці додайте розтоплене, але не гаряче масло. Лишіть на 10–15 хвилин.'], ['Посмажте млинці', 'Перед першим млинцем ледь змастіть сковорідку олією, далі вона вже не потрібна.'], ['Зваріть вишню', 'З\'єднайте вишню з цукром і крохмалем, помішуйте на вогні до загустіння. Накрийте плівкою впритул і охолодіть.'], ['Розітріть сир', 'Змішайте сир, пудру та сметану. Для гладкості збийте блендером.'], ['Згорніть із двох боків', 'На один край млинця покладіть сир, на другий вишню. Закрутіть обидва краї до середини.'], ['Обійміть маком', 'Інший млинець змастіть маком, покладіть на нього попередній і загорніть усе разом. Розріжте навпіл.']],
  good: ['Кисломолочний сир дає білок і кальцій.', 'Вишня додає кислинки, тому цукру можна менше.', 'Млинець смажиться майже без олії.'],
  easy: ['Половину борошна замініть гречаним: смак стане горіховим.', 'Замість сметани візьміть густий йогурт, а замість пудри стиглий банан.', 'Шоколад зверху лишіть для краси, кількома тонкими нитками.', 'Порція: одна половинка налисника.'],
  all: 'пшениця (глютен), молоко, яйця.' },

 plyatsok: { name: 'Пляцок «Старий Львів»', short: 'Пляцок', f: '#f6be61', g: 'linear-gradient(#f6bd5b,#f8c062 25%,#f9c364 50%,#fac365 75%,#f6be61)', gm: '#f5b64c', top: '#f6bd5b', o: '#1b1216', thread: '#c4122f', tone: 'dark', sugar: 430, tag: 'Шістнадцять шарів: мед, шоколад, горіхи, чорнослив. Львівська класика для великої гостини.',
  lead: 'Мед, шоколад, горіхи, чорнослив і крем. Шістнадцять шарів, як поверхи старої кам\'яниці.',
  pic: ['plyatsok-2', 'Шари пляцка зблизька', [[74, 5.8, 'Шоколадна глазур'], [24, 9.6, 'Шоколадно-медовий корж'], [74, 17, 'Білий заварний крем'], [28, 26, 'Крем зі згущеним молоком'], [64, 42, 'Білковий корж: горіхи й чорнослив']]],
  h: 'Пиріг, який печуть на всю вулицю',
  tale: ['У Галичині є окреме слово для випічки, яку печуть цілою бляхою й ріжуть на порційні шматочки: пляцок. Воно прийшло з польської, де означає плаский пиріг або корж. Торт ставлять одному імениннику, а пляцка має вистачити всім.', 'Перед Різдвом львівські господині починають пекти заздалегідь, і в кожної є своя родинна тека з рецептами. «Старого Львова» треба ще й уміти дочекатися: він смакує, коли коржі вбрали крем.', 'Рецепт галицький, а стіл наш, степанівський. Код нації складається з усіх країв одразу. Та й солодке нам не чуже: у Степанівці понад сто років стояв цукровий завод.'],
  code: 'Ромб складено точно за порядком шарів: шоколад, білий крем, шоколад, крем зі згущенкою, горіховий корж і далі до глазурі.',
  ing: [['Білкові коржі, 2 штуки', [[6, 'шт.', 'яєчні білки', 'white'], [1, 'г', 'сіль', 'white'], [150, 'г', 'дрібний цукор', 'sugar'], [300, 'г', 'волоські горіхи', 'nut'], [200, 'г', 'в\'ялений чорнослив', 'plum'], [60, 'г', 'кукурудзяний крохмаль', 'white']]], ['Шоколадно-медові коржі, 6 штук', [[85, 'г', 'натуральний мед', 'gold'], [180, 'г', 'цукор', 'sugar'], [120, 'г', 'вершкове масло 82%', 'yolk'], [5, 'г', 'харчова сода', 'white'], [6, 'шт.', 'яєчні жовтки', 'yolk'], [50, 'г', 'какао', 'choc'], [420, 'г', 'пшеничне борошно', 'choc']]], ['Крем', [[600, 'мл', 'молоко', 'milk'], [100, 'г', 'цукор', 'sugar'], [40, 'г', 'ванільний пудинг, порошок', 'yolk'], [20, 'г', 'кукурудзяний крохмаль', 'white'], [350, 'г', 'вершкове масло 82%', 'yolk'], [100, 'г', 'варене згущене молоко', 'gold']]], ['Глазур', [[90, 'г', 'молочний шоколад', 'choc'], [20, 'г', 'сметана 21%', 'milk']]]],
  how: [['Заваріть медове тісто', 'Розтопіть мед із цукром і маслом, доведіть до кипіння й зніміть із вогню. За 1–2 хвилини вмішайте соду, потім жовтки. Кип\'ятіть мед лише в присутності дорослих.'], ['Спечіть 6 темних коржів', 'Додайте какао, потім борошно. Поділіть на 6 частин, розкачайте між аркушами пергаменту, наколіть виделкою. Печіть кожен 4–5 хвилин за 180 °C.'], ['Спечіть 2 горіхові коржі', 'На один корж збийте 3 білки із сіллю, всипаючи 75 г цукру, приблизно 5 хвилин. Вмішайте половину крохмалю, горіхів і чорносливу. Печіть близько 20 хвилин за 180 °C. Повторіть.'], ['Зваріть крем', 'Молоко, цукор, пудинг і крохмаль варіть, помішуючи, до загустіння. Охолодіть під плівкою. Збийте масло 6–7 хвилин і частинами додайте заварну масу.'], ['Поділіть крем на 7 частин', 'Три лишіть білими, у чотири вмішайте згущене молоко.'], ['Складіть', 'Темний корж, білий крем, темний, крем зі згущенкою, горіховий, крем зі згущенкою. Далі в тому ж порядку, доки не закінчаться коржі. Останнім буде темний.'], ['Дайте настоятися', 'Накрийте дощечкою з вантажем на 1–2 години. Розтопіть шоколад зі сметаною, полийте верх і ріжте.']],
  good: ['Волоські горіхи дають корисні жири, зокрема рослинні омега-3.', 'Чорнослив додає клітковини й солодкості без цукру.', 'Какао, мед і горіхи тут справжні, а не ароматизатори.'],
  easy: ['Це найсолодша страва меню: 430 г цукру та 470 г масла на весь пляцок. Ріжте дрібно.', 'Чорнослив і так солодкий, тож цукор у білкових коржах можна зменшити.', 'Порція: шматочок із сірникову коробку, до нього узвар або чай без цукру.', 'У першоджерелі крем ароматизують коньяком і розчинною кавою. Для ліцею ми їх прибрали.'],
  all: 'пшениця (глютен), молоко, яйця, волоські горіхи, мед.' },

 khmarynky: { name: 'Яблучні хмаринки', short: 'Хмаринки', f: '#0e2316', g: 'linear-gradient(#152d1d,#142c1c 50%,#122a1b 75%,#0e2316)', gm: '#0e2417', top: '#152d1d', o: '#fff', thread: '#3f7d3a', sugar: 20, tag: 'Яблука, збиті до повітря. Без борошна, масла та яєць, з однією ложкою пудри.',
  lead: 'Збите яблучне пюре, легке, як перший сніг. Без борошна, масла та яєць.',
  pic: ['khmarynky-2', 'Збите яблучне пюре в мисці, печені яблука, желатин, пудра й кориця', [[19, 15, 'Печені яблука'], [44, 56, 'Збите пюре'], [82, 34, 'Желатин'], [86, 65, 'Пудра'], [81, 85, 'Кориця, за бажанням']]],
  h: 'Яблуко, що дочекалося зими',
  tale: ['Колись узимку свіжих ягід не було, а яблука були. Їх складали в солому на горищі, різали скибками й сушили на печі. Так літо доживало до Різдва.', 'Із сушених яблук і груш варять узвар. На Сумщині таким відваром інколи заливали й кутю, а малих колядників пригощали яблуками.', 'Хмаринки беруть те саме яблуко й роблять із нього сніг. Рецепт сучасний, а продукт той, що ріс біля кожної хати.'],
  code: 'Чотири яблука на чотири сторони, як сад довкола хати. Між ними блакитні й рожеві сніжинки.',
  ing: [['Усе, що потрібно', [[800, 'г', 'яблука', 'red'], [30, 'г', 'желатин', 'milk'], [80, 'мл', 'вода', 'milk'], [1, 'ст. л.', 'цукрова пудра (можна замінити медом)', 'sugar']]]],
  how: [['Залийте желатин', 'Змішайте желатин із водою й лишіть набухати на 10–15 хвилин.'], ['Запечіть яблука', 'Помийте, очистьте, наріжте шматочками. Печіть 15–20 хвилин за 170 °C, поки стануть м\'якими.'], ['Зробіть пюре', 'До гарячих яблук додайте пудру або мед і збийте блендером до гладкості. Одразу вмішайте желатин, щоб він розчинився.'], ['Охолодіть', 'Накрийте плівкою впритул. Коли пюре вистигне, поставте його в холодильник, щоб загусло.'], ['Збийте в хмару', 'Збивайте міксером, доки маса посвітлішає й помітно збільшиться.'], ['Остудіть і наріжте', 'Розрівняйте у формі з пергаментом, знову охолодіть до твердості. Наріжте кубиками.']],
  good: ['В основі десерту яблука, а в них є клітковина, зокрема пектин.', 'Немає борошна, масла та яєць.', 'Одна ложка пудри на 800 г яблук.'],
  easy: ['Візьміть солодкі яблука й спробуйте зовсім без пудри.', 'Додайте корицю: смак стає солодшим без цукру.', 'Не чистьте шкірку, якщо маєте потужний блендер: клітковини буде більше.', 'Порція: три-чотири кубики.'],
  all: 'серед продуктів немає глютену, молока, яєць і горіхів. Желатин тваринний, тож вегетаріанцям не підійде.' },

 uzvar: { name: 'Узвар', short: 'Узвар', f: '#3a0d26', g: 'linear-gradient(#33091d,#33091f 27%,#370c24 50%,#47142a 75%,#45142a)', gm: '#33091e', top: '#33091d', o: '#fff', thread: '#8a3a6e', sugar: 0, tag: 'Яблука, груші й чорнослив віддають воді все літо. Глечик, що пасує до кожної страви меню.',
  lead: 'Сушені яблука, груші й чорнослив, трохи меду й жодної ложки цукру. Глечик ставлять посеред столу, бо він пасує до всього.',
  pic: ['uzvar-2', 'Покуть у хаті: глечик узвару та миска куті стоять на сіні, поруч дідух і свічка', [[24, 13, 'Дідух'], [41.5, 62, 'Узвар'], [71.5, 79, 'Кутя'], [25, 91, 'Сіно']]],
  h: 'Кво-кво, узвар на покуть!',
  tale: ['На Святвечір узвар ставили поруч із кутею на покуті, у найпочеснішому кутку хати, просто на сіно. Поки миску й глечик несли, діти квокали, як квочка, щоб у господарстві велися кури.', 'На Сумщині його заварювали із сушених яблук і груш, а інколи таким відваром заливали й кутю. Так сад, зібраний восени, повертався на стіл посеред зими.', 'У нашому меню узвар збирає всіх докупи. Яблуко він ділить із хмаринками, чорнослив і мед із пляцком, а поруч із солодкою зіркою та налисниками просто дає перевести подих.'],
  code: 'Глечик згори: посередині крапля меду, довкола плавають яблука, жовті груші та темні копчені, по вінцях біжить блакитна вода, а по кутах лежить чорнослив.',
  ing: [['Усе, що потрібно', [[2.5, 'л', 'вода', 'milk'], [110, 'г', 'сушені яблука', 'red'], [80, 'г', 'сушені груші', 'yolk'], [50, 'г', 'чорнослив без кісточок', 'plum'], [50, 'г', 'копчена груша (для легкого димку)', 'nut'], [[4, 6], 'ст. л.', 'мед', 'gold']]]],
  how: [['Промийте', 'Переберіть сухофрукти й добре промийте їх під проточною водою.'], ['Залийте', 'Складіть яблука, груші, чорнослив і копчену грушу в каструлю. Залийте холодною водою.'], ['Зваріть', 'Доведіть до кипіння й варіть на малому вогні 20–30 хвилин. Бурхливо кипіти узвар не повинен. З окропом працюйте лише в присутності дорослих.'], ['Додайте мед', 'Зніміть із вогню, дайте охолонути до теплого й тоді розмішайте мед. Почніть із меншої кількості та скуштуйте.'], ['Настояйте', 'Накрийте кришкою й лишіть щонайменше на 4 години, а краще на ніч: смак і колір стануть глибшими.'], ['Подайте', 'Перелийте в глечик разом із фруктами. Смачно і теплим, і холодним.']],
  good: ['Білого цукру немає зовсім: солодкість дають фрукти та трохи меду.', 'Фрукти з дна теж їжте: у них лишається клітковина.', 'Заміна солодкій газованці, яку легко зварити на весь клас.'],
  easy: ['Візьміть удвічі менше меду або зваріть зовсім без нього: груша й чорнослив солодкі самі.', 'Для кислинки киньте жменю сушеної вишні чи шипшини.', 'Немає копченої груші? Додайте стільки ж звичайної сушеної.', 'Порція: одна склянка.'],
  all: 'мед. Дітям до року меду давати не можна, для них узвар варять без нього. Глютену, молока, яєць і горіхів серед продуктів немає.' }
};
const order = Object.keys(D);

/* ---------- вишивка ---------- */
const tint = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = c => Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
const tones = {}; const tone = c => tones[c] || (tones[c] = [tint(c, -.24), c, tint(c, .22)]);
function X(g, x, y, s, c) {
  if (s < 4) { g.fillStyle = c; g.fillRect(x + s * .08, y + s * .08, s * .84, s * .84); return; }
  const [a, b, h] = tone(c), p = s * .2, q = s - p; g.lineCap = 'round';
  g.lineWidth = s * .3; g.strokeStyle = a; g.beginPath(); g.moveTo(x + p, y + p); g.lineTo(x + q, y + q); g.stroke();
  g.strokeStyle = b; g.beginPath(); g.moveTo(x + q, y + p); g.lineTo(x + p, y + q); g.stroke();
  if (s > 7) { g.lineWidth = s * .07; g.strokeStyle = h; g.beginPath(); g.moveTo(x + q - s * .03, y + p + s * -.02); g.lineTo(x + p - s * .02, y + q - s * .06); g.stroke(); }
}
function fit(cv) { const r = Math.min(2, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight; cv.width = w * r; cv.height = h * r; const g = cv.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); return [g, w, h]; }

/* хрестики лягають один за одним; новий малюнок на тому самому полотні скасовує попередній */
const runs = new WeakMap();
function stitch(cv, cells, s, ms = 0) {
  const g = cv.getContext('2d'), id = {}; runs.set(cv, id); let i = 0;
  const upto = n => { for (; i < n; i++) X(g, cells[i][0], cells[i][1], s, cells[i][2]); };
  if (calm || !ms) return upto(cells.length);
  const t0 = performance.now(), go = t => { if (runs.get(cv) !== id) return; const k = Math.max(0, Math.min(1, (t - t0) / ms)); upto(Math.ceil(cells.length * k)); if (k < 1) requestAnimationFrame(go); };
  requestAnimationFrame(go);
}
const ring = (x, y) => Math.max(Math.abs(x), Math.abs(y)) * 10 + (Math.atan2(y, x) + Math.PI);

const APPLE = ['......gg...', '.....gg....', '..rrrnrrr..', '.rrrrnrrrr.', 'rrwrrrrrrrr', 'rwrrrrrrrrr', 'rwrrrrrrrrd', 'rrrrrrrrrrd', '.rrrrrrrrd.', '..rrrrrrd..', '...rr.rd...'];
const PEAR = ['...n...', '...n...', '..yyy..', '..ywy..', '.yywyy.', 'yywyyyy', 'yyyyyyn', 'yyyyyyn', '.yyyyn.'];
const JUG = ['..bbbbb....', '...bbb.....', '...bab.....', '...bab.bb..', '..baaabb.b.', '.baaaaab.b.', 'baadaaaab.b', 'baaaaadab.b', 'badaaaaabb.', 'baaaadaab..', '.baaaaab...', '..bbbbb....'];
const apple = { g: 'green', r: 'red', n: 'nut', w: 'sugar', d: 'plum' };
// a >= b >= 0: восьма частка орнаменту
const star = (a, b, n) => { const p = a - b, e = Math.min(p - 1, b - 1, n - p, n - b); return p > 0 && b > 0 && p <= n && b <= n ? e : -1; };
const ORN = {
  zirka(x, y) {
    const a = Math.max(Math.abs(x), Math.abs(y)), b = Math.min(Math.abs(x), Math.abs(y)), e = star(a, b, 9), s = a + b;
    if (e >= 0) return e === 0 ? 'red' : e === 1 ? 'gold' : e === 2 ? 'red' : 'ink';
    if (a > 9 && b === 0 && a < 12) return 'yolk';
    const cx = Math.abs(a - 15), cy = Math.abs(b - 15), d = cx + cy; if (d <= 4) return d === 4 ? 'ink' : d === 2 ? 'sugar' : d === 0 ? 'red' : d === 3 ? null : 'milk';
    if (a === 20) return b % 4 === 0 ? 'ink' : 'red'; if (a === 19) return b % 4 === 2 ? 'gold' : null;
    const q = Math.abs(a - 15) + b; if (b < 5 && a > 11 && q < 4 && q % 2 === 1 && star(a, b, 9) < 0 && a > 12) return 'milk';
    return null;
  },
  nalysnyky(x, y) {
    const roll = (X, Y) => { const r = Math.hypot(X, Y); if (r > 8.6) return null; if (r > 6.9) return 'gold'; if (r > 6) return 'yolk'; if (r < .7) return 'gold'; const t = (Math.atan2(Y, X) / Math.PI / 2 + 1.25) % 1, k = Math.floor(t * 3), f = t * 3 % 1; if (Math.min(f, 1 - f) * r < .42) return 'gold'; return ['milk', 'red', 'ink'][k]; };
    const c = roll(Math.abs(x) - 9 === 0 ? 0 : (x < 0 ? x + 9.5 : x - 9.5), y < 0 ? y + 9.5 : y - 9.5); if (Math.abs(x) <= 18 && Math.abs(y) <= 18 && x && y && c) return c;
    const a = Math.max(Math.abs(x), Math.abs(y)), b = Math.min(Math.abs(x), Math.abs(y)), d = Math.abs(x) + Math.abs(y);
    if (d <= 3) return d === 3 ? 'red' : d === 0 ? 'ink' : d === 1 ? 'sugar' : null;
    if (a === 20) return 'ink'; if (a === 19) return b % 2 ? 'red' : null;
    const s = Math.abs(a - 15) + b; if (s <= 2) return s === 2 ? 'red' : s === 0 ? 'sugar' : null;
    return null;
  },
  plyatsok(x, y) {
    const d = Math.abs(x) + Math.abs(y), L = ['choc', 'choc', 'white', 'choc', 'gold', 'nut', 'plum', 'nut', 'gold', 'choc', 'milk', 'choc', 'gold', 'nut', 'plum', 'nut', 'gold', 'choc', 'sugar', 'choc'];
    if (d < 20) return L[d]; const a = Math.max(Math.abs(x), Math.abs(y)), b = Math.min(Math.abs(x), Math.abs(y));
    if (a === 20) return b % 2 ? 'choc' : 'yolk'; const c = Math.abs(a - 15) + Math.abs(b - 15); if (c <= 4 && a < 20) return c === 4 ? 'choc' : c === 2 ? 'nut' : c === 0 ? 'plum' : c === 3 ? 'yolk' : null; return null;
  },
  khmarynky(x, y) {
    const ax = Math.abs(x), ay = Math.abs(y), a = Math.max(ax, ay), b = Math.min(ax, ay);
    const c = (cx, cy) => APPLE[y - cy + 5]?.[x - cx + 5]; for (const [cx, cy] of [[-11, -11], [11, -11], [-11, 11], [11, 11]]) { const k = c(cx, cy); if (k && k !== '.') return apple[k]; }
    if (b === 0 && a < 17) return a % 4 === 0 ? 'sugar' : 'milk'; if (a - b === 0 && a < 5) return 'milk'; if (b === 1 && (a === 7 || a === 11)) return 'milk'; if (b === 2 && (a === 8 || a === 12)) return 'sugar'; if (b === 1 && a === 3) return 'sugar';
    if (a === 20) return b % 3 ? 'green' : 'apple'; if (a === 19) return b % 3 === 0 ? 'green' : null; return null;
  },
  uzvar(x, y) {
    const ax = Math.abs(x), ay = Math.abs(y), a = Math.max(ax, ay), b = Math.min(ax, ay), r = Math.hypot(x, y), m = ax + ay;
    if (m <= 4) return m === 4 || m === 2 || m === 0 ? 'gold' : m === 3 ? null : 'plum';
    const q = Math.hypot(a - 10, b); if (q < 3.7) return q > 2.4 ? 'red' : q < .8 ? 'nut' : q < 1.5 ? 'nut' : 'sugar';
    const p = PEAR[y + (y < 0 ? 12 : -4)]?.[x + (x < 0 ? 11 : -5)]; if (p && p !== '.') return p === 'w' ? 'gold' : y > 0 ? 'nut' : p === 'n' ? 'nut' : 'yolk';
    if (r > 15.4 && r < 16.5) return 'milk'; if (r > 17.3 && r < 18.4) return b % 4 < 2 ? 'milk' : null;
    const c = Math.abs(a - 16) + Math.abs(b - 16); if (c <= 3) return c === 3 ? 'plum' : c === 1 ? 'plum' : c === 0 ? 'gold' : null;
    if (a === 20) return b % 4 === 0 ? 'gold' : 'plum'; return null;
  }
};
function ornament(cv, id, only, ms = 0) {
  const [g, w] = fit(cv), s = w / 41, back = [], front = []; g.clearRect(0, 0, w, w);
  for (let y = -20; y <= 20; y++) for (let x = -20; x <= 20; x++) { const k = ORN[id](x, y); if (k) (only && k !== only ? back : front).push([(x + 20) * s, (y + 20) * s, only && k !== only ? '#ece6e2' : C[k], ring(x, y)]); }
  back.forEach(c => X(g, c[0], c[1], s, c[2])); stitch(cv, ms ? front.sort((a, b) => a[3] - b[3]) : front, s, ms);
}
// смуги рушника: 17 рядків
const BAND = {
  zirka: [18, (x, y) => { const X1 = Math.abs(x - 8), Y = Math.abs(y - 8), e = star(Math.max(X1, Y), Math.min(X1, Y), 4); if (e >= 0) return e ? 2 : 1; if (Y > 5 && X1 > 6) return (X1 + Y) % 2 ? 0 : 1; const d = Math.abs(x - 17) + Y; return d <= 3 ? (d === 3 ? 1 : d === 0 ? 2 : 0) : 0; }],
  nalysnyky: [18, (x, y) => { const r = Math.hypot(x - 8, y - 8), t = Math.atan2(y - 8, x - 8) / 6.283 + .5; if (r <= 8.4) { const q = r - t * 3; return ((q % 3) + 3) % 3 < 1.4 ? 1 : q < 2 ? 2 : 0; } const d = Math.abs(x - 17) + Math.abs(y - 8); return d < 3 ? 2 : 0; }],
  plyatsok: [18, (x, y) => { const d = Math.abs(x - 8) + Math.abs(y - 8); if (d < 9) return d % 3 === 0 ? 1 : d % 3 === 1 ? 2 : 0; const c = Math.min(Math.abs(x - 17), Math.abs(x + 1)) + Math.min(y, 16 - y); return c < 6 ? (c % 2 ? 0 : 1) : 0; }],
  khmarynky: [18, (x, y) => { const k = APPLE[y - 3]?.[x - 3]; if (k && k !== '.') return k === 'g' || k === 'w' || k === 'n' ? 2 : 1; const d = Math.abs(x - 17), v = Math.abs(y - 8); return (d === 0 && v < 5) || (d === v && v < 4) || (v === 0 && d < 3) ? 2 : 0; }],
  uzvar: [18, (x, y) => { const k = JUG[y - 2]?.[x - 2]; if (k && k !== '.') return k === 'b' ? 1 : k === 'a' ? 2 : 0; const d = Math.abs(x - 16), v = Math.abs(y - 8); return d + v < 3 ? (d + v === 2 ? 1 : 2) : d === 0 && (v === 5 || v === 6) ? 2 : 0; }]
};
function band(id, y0, w, s, c1, c2) { const [P, f] = BAND[id], n = Math.ceil(w / s / 2 / P) * P + P, off = w / 2 - 8.5 * s, out = []; for (let x = -n; x < n; x++) { const px = off + x * s; if (px < -s || px > w) continue; const m = ((x % P) + P) % P; for (let y = 0; y < 17; y++) { const k = f(m, y); if (k) out.push([px, y0 + y * s, k === 1 ? c1 : c2]); } } return out; }

/* ---------- громада: візерунок із літер назви ---------- */
const VIL = ['Степанівка', 'Білоусівка', 'Глиняне', 'Головашівка', 'Закумське', 'Кононенкове', 'Косівщина', 'Малі Вільми', 'Миловидівка', 'Надточієве', 'Новомихайлівка', 'Новосуханівка', 'Олександрівка', 'Підліснівка', 'Солідарне', 'Степне', 'Червоний Кут', 'Чернецьке'];
const ABC = 'абвгґдеєжзиіїйклмнопрстуфхцчшщьюя', VN = 9;
// літери по черзі вибирають величину зірки, її середину, кути й промені; усе віддзеркалено на вісім боків
function code(name) {
  const l = [...name.toLowerCase()].map(c => ABC.indexOf(c)).filter(i => i >= 0), at = i => l[i % l.length], n = 5 + (l.length + at(0)) % 3, m = {};
  const put = (a, b, c) => { if (a <= VN && b >= 0 && b <= a) m[a + ',' + b] = c; };
  const inner = at(1) % 3, corner = at(2) % 4, ray = at(3) % 3, sum = l.reduce((s, x, i) => s + x * (i + 3), 0);
  for (let a = 0; a <= n; a++) for (let b = 0; b <= a; b++) { const e = star(a, b, n); if (e >= 0) put(a, b, e === 0 ? 'red' : [e % 2 ? 'ink' : 'red', e === 1 ? null : 'ink', e === 1 ? 'red' : null][inner]); }
  for (let a = n + 1; a <= VN; a++) { if (ray === 0 || (ray === 1 && a % 2)) put(a, 0, 'ink'); if (ray === 2) { put(a, 0, 'red'); if (a === VN - 1) put(a, 1, 'red'); } }
  for (let a = 5; a <= VN; a++) for (let b = 4; b <= a; b++) { if (star(a, b, n) >= 0) continue; const d = Math.abs(a - 7) + Math.abs(b - 7), v = [d === 2 ? 'ink' : d === 0 ? 'red' : null, d <= 1 ? 'red' : null, a === b && a > 5 ? 'ink' : d === 1 ? 'red' : null, a + b === 14 ? 'red' : d === 0 ? 'ink' : null][corner]; if (v) put(a, b, v); }
  for (let i = 0; i < 3; i++) if ((sum >> i) & 1) { const [a, b] = [[VN, 3], [VN, 5], [8, 3]][i]; put(a, b, i === 1 ? 'red' : 'ink'); }
  return m;
}
$('#vil').innerHTML = VIL.map(n => `<li><canvas data-vil="${n}" aria-hidden="true"></canvas>${n}</li>`).join('');
function village(c, ms) { const m = code(c.dataset.vil), w = fit(c)[1], s = w / (2 * VN + 1), out = []; for (let y = -VN; y <= VN; y++) for (let x = -VN; x <= VN; x++) { const k = m[Math.max(Math.abs(x), Math.abs(y)) + ',' + Math.min(Math.abs(x), Math.abs(y))]; if (k) out.push([(x + VN) * s, (y + VN) * s, C[k], ring(x, y)]); } stitch(c, out.sort((a, b) => a[3] - b[3]), s, ms); }

/* ---------- живе фото: [комп'ютер x y розмір], [телефон x y розмір] у відсотках ---------- */
const FIRE = {
  hero: [[52.8, 26.2, 9, 31.3, 16.9, 13], [95.1, 23.9, 9, 92.9, 15.5, 13], [98.6, 27, 9, 98, 17.5, 13]], zirka: [[84.6, 1.2, 11, 72.8, 37, 17]],
  nalysnyky: [[92, 19, 11, 87, 46.4, 17]], plyatsok: [[85.5, 6, 11, 84.5, 40.5, 17]], khmarynky: [[92.1, 9, 11, 89.2, 43.4, 17]], uzvar: [[92.8, 9.6, 11, 88, 32.6, 17]], 'uzvar-2': [[91.1, 35.4, 14, 91.1, 35.4, 14]], koliada: [[56.3, 17.6, 30, 56.3, 17.6, 30], [85.4, 41.5, 11, 85.4, 41.5, 11]]
};
const PANES = [[77.2, 3.4, 7.8, 12.6, 66.7, 2.2, 11.3, 8.1], [87, 2.4, 8.5, 13.2, 81, 1.5, 12.4, 8.6], [77.2, 18.4, 7.9, 12.8, 66.7, 11.9, 11.5, 8.3], [87.1, 18, 8.3, 13.8, 81.1, 11.7, 12.2, 8.9]];
const fire = id => FIRE[id].map(([x, y, r, a, b, q]) => `<span class="glow" style="--x:${x}%;--y:${y}%;--r:${r}%;--mx:${a}%;--my:${b}%;--mw:${q}%"></span>`).join('');
$('.hero .fr').insertAdjacentHTML('beforeend', fire('hero') + '<span class="glow cold" style="--x:91.7%;--y:6.2%;--r:3.6%;--mx:88%;--my:4%;--mw:5.6%"></span>' + PANES.map(p => `<span class="pane" style="${['x', 'y', 'w', 'h', 'mx', 'my', 'mw', 'mh'].map((k, i) => `--${k}:${p[i]}%`).join(';')}"></span>`).join(''));
/* сніг із хрестиків, малюється тільки поки його видно */
function flakes(cv) {
  if (calm) return; let on = false, g, w, h, F, last = 0; const col = cv.dataset.c;
  const init = () => { w = cv.width = cv.clientWidth; h = cv.height = cv.clientHeight; g = cv.getContext('2d'); g.lineCap = 'round'; g.strokeStyle = col; F = Array.from({ length: Math.min(70, Math.round(w * h / 9000)) }, () => ({ x: Math.random() * w, y: Math.random() * h, s: 2 + Math.random() * 4, v: 14 + Math.random() * 26, p: Math.random() * 6 })); };
  const go = t => { if (!on) return; requestAnimationFrame(go); if (t - last < 30) return; const dt = Math.min(.1, (t - last) / 1000); last = t; if (cv.clientWidth !== w) init(); g.clearRect(0, 0, w, h); for (const f of F) { f.y += f.v * dt; f.x += Math.sin(t / 1400 + f.p) * .25; if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; } g.globalAlpha = f.s / 11; g.lineWidth = f.s * .45; g.beginPath(); g.moveTo(f.x - f.s, f.y - f.s); g.lineTo(f.x + f.s, f.y + f.s); g.moveTo(f.x + f.s, f.y - f.s); g.lineTo(f.x - f.s, f.y + f.s); g.stroke(); } };
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) { init(); last = performance.now(); requestAnimationFrame(go); } }).observe(cv);
}

/* ---------- сторінки ---------- */
const num = n => String(+n.toFixed(1)).replace('.', ',');
const cross = c => `<svg viewBox="0 0 20 20" stroke-width="5.4" stroke-linecap="round" aria-hidden="true"><path d="M4 4 16 16" stroke="${tint(C[c], -.24)}"/><path d="M16 4 4 16" stroke="${C[c]}"/></svg>`;
const HERO = { name: 'Код нації', g: 'linear-gradient(#2e1204,#331707 25%,#2f1507 50%,#231004 75%,#1d0b02)', o: '#fff', gm: '#1d0b02' };
const src = (id, alt = '', lazy = true, cls = '', port = true) => `<picture>${port ? `<source media="(max-width:680px)" srcset="img/m/${id}.webp">` : `<source media="(max-width:680px)" srcset="img/s/${id}.webp">`}<source media="(max-width:1000px)" srcset="img/s/${id}.webp"><img src="img/${id}.webp" alt="${alt}"${cls ? ` class="${cls}"` : ''} width="1536" height="1024"${lazy ? ' loading="lazy"' : ''}></picture>`;
const pic = (id, alt = '', lazy = true, live = '') => `<div class="pic"><div class="fr">${src(id, alt, lazy)}${live}</div></div>`;
// межі шарів пляцка на фото, у відсотках висоти
const CUT = [0, 4.9, 14, 18.4, 24, 29.2, 34.6, 50, 59.4, 63.9, 68.8, 74.4, 78.7, 94.2, 100];
$('#menu').innerHTML = order.map(id => `<a class="ph" style="--g:${D[id].g};--gm:${D[id].gm};--o:${D[id].o}" href="#${id}"><div class="t"><h3>${D[id].name}</h3><p>${D[id].tag}</p><b>Відкрити сторінку</b></div>${pic(id)}</a>`).join('');
$('#sugar').innerHTML = [...order].sort((a, b) => D[b].sugar - D[a].sugar).map(id => `<div class="row"><div><span>${D[id].name}</span><b>${id === 'nalysnyky' ? 'до ' : ''}${D[id].sugar} г</b></div><div class="xs" aria-hidden="true">${Array.from({ length: Math.round(D[id].sugar / 10) }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div></div>`).join('');
const ctl = id => (D[id].ctl ? `<label class="ctl" for="r-${id}">${D[id].ctl[0]}<input type="range" id="r-${id}" min="0" max="100" value="100"><span><i style="font-style:normal">${D[id].ctl[1]}</i><i style="font-style:normal">${D[id].ctl[2]}</i></span></label>` : '') + '<button class="btn" data-go>До рецепта</button>';
$('#pages').innerHTML = order.map((id, i) => {
  const d = D[id], nx = order[i + 1], n = nx ? D[nx] : HERO;
  return `<article class="view" id="v-${id}" data-tone="${d.tone || 'light'}" style="--field:${d.f};--on:${d.o};--num:${id === 'plyatsok' ? '#c4122f' : id === 'zirka' ? '#8a0716' : id === 'khmarynky' ? '#2f6b34' : id === 'uzvar' ? '#7a2a5e' : '#1d4e9e'}" hidden>
<section class="top ph" style="--g:${d.g};--o:${d.o};--gm:${d.gm}"><div class="t"><h1 tabindex="-1">${d.name}</h1><p>${d.lead}</p></div>
${id === 'zirka' ? `<div class="pic"><div class="fr" id="oven">${src('zirka-raw')}${src('zirka', 'Різдвяна зірка з маком на тарілці', true, 'bake')}${fire(id)}</div></div>` : pic(id, d.name, true, fire(id))}${id === 'khmarynky' ? '<canvas class="flakes" data-c="#ffffff" aria-hidden="true"></canvas>' : ''}<div class="low">${ctl(id)}</div></section>
<div class="rush"><canvas data-band="${id}" aria-hidden="true"></canvas></div>
<section class="tale"><div class="w"><h2>${d.h}</h2>${d.tale.map(t => `<p>${t}</p>`).join('')}</div><figure class="${id === 'plyatsok' ? 'cake' : d.pic[2].length ? '' : 'tall'}"><div>${src(d.pic[0], d.pic[1], true, '', false)}${id === 'zirka' ? fire('koliada') : id === 'uzvar' ? fire('uzvar-2') : ''}${id === 'plyatsok' ? CUT.slice(1).map((b, i) => `<b class="lay" style="--a:${Math.max(0, CUT[i] - .25)}%;--b:${100 - b}%;--n:${CUT.length - 2 - i}"></b>`).join('') : ''}${d.pic[2].map(([x, y, t], n) => `<i style="left:${x}%;top:${y}%;--n:${n}">${t}</i>`).join('')}</div></figure></section>
<section class="band rec"><div class="in"><div class="rg">
<div class="code"><canvas class="orn" data-orn="${id}" role="img" aria-label="Вишитий код страви. ${d.code}"></canvas><p class="say" aria-live="polite">${d.code}</p></div>
<div class="ing"><h2 style="margin-bottom:20px">Продукти й нитки</h2><div class="mul" role="group" aria-label="Скільки рецептів готуємо"><span>Готуємо</span>${[1, 2, 4].map(k => `<button data-k="${k}" aria-pressed="${k === 1}">×${k}</button>`).join('')}</div>
${d.ing.map(([h, l]) => `<h3>${h}</h3>${l.map(([q, u, t, c]) => `<button data-c="${c}" data-q="${[].concat(q)}" data-u="${u}" aria-pressed="false">${cross(c)}<span>${t}</span><b></b></button>`).join('')}`).join('')}</div>
</div><div class="how"><div class="hd"><h2>Як готувати</h2><button class="btn" data-cook="${id}">Готувати покроково</button></div><ol>${d.how.map(([a, b]) => `<li><p><b>${a}</b>${b}</p></li>`).join('')}</ol></div></div></section>
<section class="band fit"><div class="in"><div><h2>Що тут корисного</h2><ul>${d.good.map(t => `<li>${t}</li>`).join('')}</ul></div><div><h2>Як зробити легше</h2><ul>${d.easy.map(t => `<li>${t}</li>`).join('')}</ul></div><footer><p><b>Алергени:</b> ${d.all}</p></footer></div></section>
<a class="next ph${nx ? '' : ' bare'}" href="#${nx || 'kod'}" style="--g:${n.g};--gm:${n.gm};--o:${n.o}"><div class="t"><p>Далі</p><h2>${n.name}</h2></div>${pic(nx || 'hero')}</a></article>`;
}).join('');

for (const id of order) {
  const v = $('#v-' + id), say = $('.say', v), orn = $('.orn', v), btns = $$('.ing button[data-c]', v);
  const amounts = k => btns.forEach(b => { const q = b.dataset.q.split(',').map(Number); $('b', b).textContent = q[0] ? q.map(n => num(n * k)).join('–') + ' ' + (b.dataset.u === 'пакетик' && k > 1 ? 'пакетики' : b.dataset.u) : b.dataset.u; });
  amounts(1);
  $('.mul', v).onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('.mul button', v).forEach(x => x.setAttribute('aria-pressed', x === b)); amounts(+b.dataset.k); };
  btns.forEach(b => b.onclick = () => {
    const on = b.getAttribute('aria-pressed') !== 'true'; btns.forEach(x => x.setAttribute('aria-pressed', on && x === b));
    ornament(orn, id, on ? b.dataset.c : null, 520);
    const pals = btns.filter(x => x.dataset.c === b.dataset.c && x !== b).map(x => $('span', x).textContent.replace(/ \(.*/, ''));
    say.textContent = on ? `Нитка: ${$('span', b).textContent.replace(/ \(.*/, '')}.${pals.length ? ' Цим самим кольором вишито: ' + [...new Set(pals)].join(', ') + '.' : ' Має власний колір.'}` : d(id);
    peek(on && id, b.dataset.c, say.textContent);
  });
}
function d(id) { return D[id].code; }
const pk = $('#peek');
function peek(id, c, text) { pk.classList.toggle('on', !!id); pk.ariaHidden = !id; if (id && pk.offsetWidth) { $('p', pk).textContent = text; ornament($('canvas', pk), id, c, 520); } }
$('button', pk).onclick = () => { const b = $('.ing button[data-c][aria-pressed=true]', $('#v-' + cur)); b ? b.click() : peek(0); };

/* ---------- покрокове готування ---------- */
const cook = $('#cook'), timers = []; let ci = 0, cid = '', ac = null, tick = 0;
const times = t => [...t.matchAll(/(?:(\d+(?:,\d+)?)–)?(\d+(?:,\d+)?)\s(хвилин|годин)/g)].map(m => { const n = parseFloat((m[1] || m[2]).replace(',', '.')) * (m[3] === 'годин' ? 60 : 1); return n; });
const mins = n => n >= 60 ? (n % 60 ? Math.floor(n / 60) + ' год ' + n % 60 + ' хв' : n / 60 + ' год') : n + ' хв';
function cookDraw() {
  const x = D[cid], n = x.how.length, [h, t] = x.how[ci] || []; $('header b', cook).textContent = x.short; $('.bar', cook).innerHTML = x.how.map((_, i) => `<i class="${i <= ci ? 'on' : ''}"></i>`).join('');
  $('#cook-b').disabled = !ci; $('#cook-n').textContent = ci < n - 1 ? 'Далі' : ci < n ? 'Готово' : 'До страви';
  if (ci === n) { $('.st>div', cook).innerHTML = `<canvas class="fin" aria-hidden="true"></canvas><h2>Смачного!</h2><p>${x.easy.find(l => l.startsWith('Порція')) || ''}</p>`; $('.st', cook).scrollTop = 0; requestAnimationFrame(() => ornament($('.fin', cook), cid, null, 1500)); return; }
  $('.st>div', cook).innerHTML = `<span>${ci + 1}</span><h2>${h}</h2><p>${t}</p><div class="go">${[...new Set(times(t))].map(m => `<button class="btn alt" data-min="${m}">Засікти ${mins(m)}</button>`).join('')}</div>`; $('.st', cook).scrollTop = 0;
}
const step = k => { const n = D[cid].how.length; if (ci + k > n) { ci = 0; return cook.close(); } if (ci + k < 0) return; ci += k; cook.style.setProperty('--dx', k * 40 + 'px'); cookDraw(); };
function runDraw() {
  const now = Date.now(); $('#run').innerHTML = timers.map((t, i) => { const s = Math.max(0, Math.ceil((t.end - now) / 1000)); return `<button data-i="${i}" class="${s ? '' : 'done'}" aria-label="Прибрати таймер: ${t.name}">${t.name}: ${s ? (s >= 3600 ? Math.floor(s / 3600) + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') : Math.floor(s / 60)) + ':' + String(s % 60).padStart(2, '0') : 'готово!'} ×</button>`; }).join('');
  for (const t of timers) if (!t.rang && now >= t.end) { t.rang = 1; try { for (let i = 0; i < 6; i++) { const o = ac.createOscillator(), g = ac.createGain(), a = ac.currentTime + i * .35; o.frequency.value = i % 2 ? 1046 : 784; g.gain.setValueAtTime(.0001, a); g.gain.exponentialRampToValueAtTime(.3, a + .02); g.gain.exponentialRampToValueAtTime(.0001, a + .3); o.connect(g).connect(ac.destination); o.start(a); o.stop(a + .32); } } catch { } if (!cook.open) { cid = t.id; ci = t.i; openCook(); } }
  clearTimeout(tick); if (timers.some(t => !t.rang)) tick = setTimeout(runDraw, 250);
}
function openCook() { const v = $('#v-' + cid); cook.style.setProperty('--field', D[cid].f); cook.style.setProperty('--on', D[cid].o); cook.dataset.tone = D[cid].tone || 'light'; cookDraw(); runDraw(); if (!cook.open) cook.showModal(); $('#cook-n').focus(); }
$$('[data-cook]').forEach(b => b.onclick = () => { if (cid !== b.dataset.cook || ci >= D[cid].how.length) ci = 0; cid = b.dataset.cook; openCook(); });
$('#cook-x').onclick = () => cook.close(); $('#cook-b').onclick = () => step(-1); $('#cook-n').onclick = () => step(1);
cook.onkeydown = e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); e.stopPropagation(); };
$('.st', cook).onclick = e => { const b = e.target.closest('[data-min]'); if (!b) return; try { ac = ac || new AudioContext(); ac.resume(); } catch { } timers.push({ name: D[cid].how[ci][0], end: Date.now() + b.dataset.min * 6e4, id: cid, i: ci }); runDraw(); };
$('#run').onclick = e => { const b = e.target.closest('button'); if (b) { timers.splice(+b.dataset.i, 1); runDraw(); } };
/* гортання пальцем */
function swipe(el, go) { let x = 0, y = 0, on = false; el.addEventListener('touchstart', e => { on = e.touches.length === 1 && !e.target.closest('input'); x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true }); el.addEventListener('touchend', e => { if (!on) return; const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 2) go(dx < 0 ? 1 : -1); }, { passive: true }); }
swipe($('.st', cook), step);

/* ---------- піч: сире тісто / з печі ---------- */
const oven = $('#oven'), heat = $('#r-zirka'); let bakeRun = 0;
const bake = v => { oven.style.setProperty('--p', v <= 0 ? '0%' : v >= 100 ? '100%' : (phone.matches ? 3 + v * .88 : 36 + v * .57) + '%'); heat.value = v; };
heat.oninput = () => { bakeRun++; bake(+heat.value); };
function bakeIn() { const id = ++bakeRun; if (calm) return bake(100); bake(0); const t0 = performance.now() + 900, go = t => { if (id !== bakeRun) return; const k = Math.max(0, Math.min(1, (t - t0) / 2200)); bake(k * k * (3 - 2 * k) * 100); if (k < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); }
$$('[data-go]').forEach(b => b.onclick = () => $('.rec', b.closest('.view')).scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }));

/* ---------- маршрути ---------- */
let cur = 'start';
const nav = ['start', ...order, 'kod'];
const seen = (el, cb, o) => { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); cb(e.target); } }), o); [].concat(el).forEach(x => io.observe(x)); return io; };
const needle = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { needle.unobserve(e.target); e.target.sewn = true; e.target.sew(true); } }), { threshold: .2 });
// fresh: сторінку щойно відкрили, полотна чекають, доки їх побачать; інакше (зміна ширини) малюємо одразу
function paint(id, fresh) {
  const v = $('#v-' + id), byX = l => l.sort((a, b) => a[0] - b[0]), put = (c, sew) => { c.sew = sew; if (fresh && !calm) { c.sewn = false; runs.set(c, {}); fit(c); needle.unobserve(c); needle.observe(c); } else if (c.sewn || calm) sew(false); };
  labels(v);
  if (id === 'start') { put($('[data-strip]'), a => { const c = $('[data-strip]'), [, w, h] = fit(c), s = h / 19; stitch(c, band('zirka', s, w, s, C.red, C.ink), s, a && 1100); }); $$('[data-vil]').forEach(c => put(c, a => village(c, a && 800))); }
  $$('canvas[data-orn]', v).forEach(c => put(c, a => ornament(c, id, $('.ing button[aria-pressed=true][data-c]', v)?.dataset.c, a && 1500)));
  $$('canvas[data-band]', v).forEach(c => put(c, a => { const [, w, h] = fit(c), s = h / 19; stitch(c, band(id, s, w, s, id === 'plyatsok' ? '#1b1216' : '#ffffff', { zirka: '#f6c838', nalysnyky: '#f6c838', plyatsok: '#c4122f', khmarynky: '#a8cf45', uzvar: '#f0a030' }[id]), s, a && 1100); }));
  if (id === 'kod') { const c = $('#towel'), w = c.clientWidth, s = Math.max(6, Math.min(13, w / 110)); c.style.height = s * 100.5 + 'px'; put(c, a => { fit(c); const l = order.flatMap((o, i) => band(o, s * (3 + i * 19.5), w, s, i === 1 ? C.ink : C.red, i === 1 ? C.red : C.ink)); for (let x = 0; x < w / s; x++) for (const y of [s, s * 98.7]) l.push([x * s, y, C[x % 2 ? 'red' : 'ink']]); stitch(c, byX(l), s, a && 1900); }); pad.draw(); }
}
$$('.flakes').forEach(flakes);
// підписи на фото не вилазять за його край
function labels(v) { $$('.tale figure', v).forEach(f => { const W = f.clientWidth, box = f.firstElementChild, w = box.offsetWidth; $$('i', f).forEach(i => { i.style.marginLeft = ''; const x = (W - w) / 2 + parseFloat(i.style.left) / 100 * w, half = i.offsetWidth / 2 + 8; i.style.marginLeft = Math.max(half, Math.min(W - half, x)) - x + 'px'; }); }); }
// поки фото не видно, полум'я і сніг на ньому стоять
if (!calm) { const rest = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('rest', !e.isIntersecting))); $$('.fr,.tale figure').forEach(f => $('.glow', f) && rest.observe(f)); }
if (calm) $$('.tale figure,.xs').forEach(e => e.classList.add('built', 'sewn'));
else { seen($$('.tale figure'), e => e.classList.add('built'), { threshold: .35 }); seen($$('h2').filter(h => !h.closest('dialog')), e => e.classList.add('sewn')); seen($$('.xs'), e => e.classList.add('sewn'), { threshold: 1 }); }
const phone = matchMedia('(max-width:680px)'), mid = matchMedia('(max-width:1000px)'), got = {};
const load = id => got[id] || (got[id] = Promise.all((id === 'zirka' ? ['zirka', 'zirka-raw'] : [id]).map(n => { const i = new Image(); i.src = `img/${phone.matches ? 'm/' : mid.matches ? 's/' : ''}${n}.webp`; return i.decode().catch(() => { }); })));
let homeY = 0;
const shown = e => { const r = e.getBoundingClientRect(); return r.bottom > 80 && r.top < innerHeight - 80; };
async function route(first) {
  const h = location.hash.slice(1), id = nav.includes(h) ? h : 'start', part = ['menu', 'hromada'].includes(h) && $('#' + h), was = cur, root = document.documentElement;
  const card = d => D[d] && $(`#menu a[href="#${d}"]`), top = d => $('.top', $('#v-' + d));
  const swap = () => {
    if (was === 'start') homeY = scrollY;
    $$('.view').forEach(v => v.hidden = v.id !== 'v-' + id); const x = D[id], H = $('body>header'), tone = x ? x.top : id === 'kod' ? '#8a0716' : '#2e1204';
    H.style.setProperty('--hb', tone); H.style.setProperty('--hc', x ? x.o : '#fff'); $('meta[name=theme-color]').content = tone;
    $$('body>header nav a').forEach(a => a.hash === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); $('nav a[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
    if (part) part.scrollIntoView(); else scrollTo(0, id === 'start' && !first ? homeY : 0);
    peek(0); cur = id; paint(id, true); if (id === 'zirka') bakeIn(); if (!first && !part) $('h1', $('#v-' + id)).focus({ preventScroll: true });
  };
  if (id === cur && !first) { if (part) part.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); else scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); return; }
  root.dataset.dir = nav.indexOf(id) < nav.indexOf(cur) ? 'back' : '';
  if (!first && D[id]) await Promise.race([load(id), new Promise(r => setTimeout(r, 900))]);
  if (first || calm || !document.startViewTransition) return swap();
  // картка на екрані: вона сама стає верхом сторінки, і навпаки
  const a = was === 'start' && card(id), from = a ? (shown(a) ? a : null) : id === 'start' && D[was] && shown(top(was)) ? top(was) : null; let to = null;
  if (from) { from.style.viewTransitionName = 'dish'; root.dataset.morph = ''; }
  const vt = document.startViewTransition(() => { if (from) from.style.viewTransitionName = ''; swap(); if (from) { to = a ? top(id) : card(was); if (shown(to)) to.style.viewTransitionName = 'dish'; } });
  vt.finished.catch(() => { }).then(() => { if (to) to.style.viewTransitionName = ''; if (from) delete root.dataset.morph; });
}
addEventListener('hashchange', () => route());
addEventListener('keydown', e => { if (cook.open || e.target.matches?.('input,#pad') || e.metaKey || e.ctrlKey || e.altKey) return; const i = nav.indexOf(cur) + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : NaN); if (nav[i]) location.hash = nav[i]; });
$$('.top').forEach(t => swipe(t, k => { const i = nav.indexOf(cur) + k; if (nav[i]) location.hash = nav[i]; }));

/* ---------- своє полотно ---------- */
const pad = (() => {
  const cv = $('#pad'), N = 14, keys = ['red', 'ink', 'gold', 'yolk', 'blue', 'green', 'sugar']; let col = 'red', m = {}, hist = [], at = [0, 0], key = false;
  const base = () => { const o = {}; for (let b = 0; b <= N; b++) for (let a = b; a <= N; a++) { const e = star(a, b, 6); if (e >= 0) o[a + ',' + b] = e === 0 ? 'red' : e === 1 ? 'ink' : 'gold'; } return o; };
  try { m = JSON.parse(localStorage.getItem('kod-pad')) || base(); } catch { m = base(); }
  const save = () => { try { localStorage.setItem('kod-pad', JSON.stringify(m)); } catch { } };
  const draw = () => { const [g, w] = fit(cv), s = w / (2 * N + 1); if (!w) return; g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); g.fillStyle = '#d9d2ce'; for (let y = 0; y <= 2 * N + 1; y++) for (let x = 0; x <= 2 * N + 1; x++) g.fillRect(x * s - 1, y * s - 1, 2, 2);
    for (let y = -N; y <= N; y++) for (let x = -N; x <= N; x++) { const a = Math.max(Math.abs(x), Math.abs(y)), b = Math.min(Math.abs(x), Math.abs(y)), k = m[a + ',' + b]; if (k && C[k]) X(g, (x + N) * s, (y + N) * s, s, C[k]); }
    if (key) { g.strokeStyle = '#1b1216'; g.lineWidth = 3; g.strokeRect((at[0] + N) * s, (at[1] + N) * s, s, s); } };
  const put = (x, y) => { if (Math.abs(x) > N || Math.abs(y) > N) return; const k = Math.max(Math.abs(x), Math.abs(y)) + ',' + Math.min(Math.abs(x), Math.abs(y)); if (col === 'none') delete m[k]; else m[k] = col; draw(); };
  const cell = e => { const r = cv.getBoundingClientRect(), s = r.width / (2 * N + 1); return [Math.floor((e.clientX - r.left) / s) - N, Math.floor((e.clientY - r.top) / s) - N]; };
  let down = false; const push = () => { hist.push(JSON.stringify(m)); if (hist.length > 60) hist.shift(); };
  cv.onpointerdown = e => { down = true; key = false; push(); try { cv.setPointerCapture(e.pointerId); } catch { } put(...cell(e)); }; cv.onpointermove = e => { if (down) put(...cell(e)); }; cv.onpointerup = cv.onpointercancel = () => { down = false; save(); };
  cv.onkeydown = e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (d) { e.preventDefault(); key = true; at = at.map((v, i) => Math.max(-N, Math.min(N, v + d[i]))); draw(); } if (e.key === ' ') { e.preventDefault(); key = true; push(); put(...at); save(); } };
  const names = { red: 'червона', ink: 'чорна', gold: 'медова', yolk: 'жовта', blue: 'синя', green: 'зелена', sugar: 'рожева' };
  $('#threads').innerHTML = keys.map(k => `<button style="--c:${C[k]}" data-k="${k}" aria-label="${names[k]} нитка" aria-pressed="${k === col}"></button>`).join('') + '<button style="--c:#fff" data-k="none" aria-label="Розпорювати" title="Розпорювати" aria-pressed="false"><svg viewBox="0 0 50 50" stroke="#1b1216" stroke-width="3"><path d="M13 37 37 13"/></svg></button>';
  $('#threads').onclick = e => { const b = e.target.closest('button'); if (!b) return; col = b.dataset.k; $$('#threads button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  $('#undo').onclick = () => { if (hist.length) { m = JSON.parse(hist.pop()); draw(); save(); } }; $('#clear').onclick = () => { push(); m = {}; draw(); save(); };
  return { draw };
})();

/* ---------- запуск ---------- */
let rw = innerWidth; const ro = new ResizeObserver(() => { if (innerWidth !== rw) { rw = innerWidth; paint(cur, false); } }); ro.observe(document.body);
/* ---------- заставка: зірка вишивається, а тоді розпорюється на стіл ---------- */
function intro() {
  const box = $('#intro'), h = location.hash.slice(1); let old; try { old = sessionStorage.getItem('kod-intro'); sessionStorage.setItem('kod-intro', '1'); } catch { }
  if (calm || old || (h && h !== 'start')) return box.remove();
  const root = document.documentElement, cv = $('canvas', box), W = innerWidth, H = innerHeight, r = Math.min(1.5, devicePixelRatio || 1); root.classList.add('wait');
  cv.width = W * r; cv.height = H * r; const g = cv.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); g.fillStyle = '#5d010a'; g.fillRect(0, 0, W, H); box.classList.add('go');
  const s = Math.max(13, Math.round(Math.min(W, H) / 29)), px = i => W / 2 + (i - .5) * s, py = i => H / 2 + (i - .5) * s, nx = Math.ceil(W / s / 2) + 1, ny = Math.ceil(H / s / 2) + 1, star8 = [], net = [];
  const hue = { red: '#ffffff', gold: '#f6c838', ink: '#b3203a', yolk: '#f6c838' };
  for (let y = -ny; y <= ny; y++) for (let x = -nx; x <= nx; x++) { const a = Math.max(Math.abs(x), Math.abs(y)), b = Math.min(Math.abs(x), Math.abs(y)), k = a < 12 && ORN.zirka(x, y); if (k && hue[k]) star8.push([px(x), py(y), hue[k], ring(x, y)]); net.push([px(x), py(y), Math.min(a, (a + b) / 1.414), a % 2 ? '#ffffff' : '#f6c838']); }
  stitch(cv, star8.sort((a, b) => a[3] - b[3]), s, 950); net.sort((a, b) => a[2] - b[2]);
  const max = net.at(-1)[2] + 3, img = $('.hero img'), pause = t => new Promise(f => setTimeout(f, t)); let started = false;
  const open = () => {
    if (started) return; started = true; runs.set(cv, {}); root.classList.remove('wait'); const t0 = performance.now(); let i = 0, j = 0;
    const go = t => { const k = Math.max(0, Math.min(1, (t - t0) / 820)), R = k * k * (1.6 - .6 * k) * max; for (; j < net.length && net[j][2] < R; j++) X(g, net[j][0], net[j][1], s, net[j][3]); for (; i < net.length && net[i][2] < R - 2.6; i++) g.clearRect(net[i][0] - .6, net[i][1] - .6, s + 1.2, s + 1.2); if (k < 1) requestAnimationFrame(go); else box.remove(); };
    requestAnimationFrame(go);
  };
  box.onpointerdown = open; Promise.all([pause(1150), Promise.race([img.decode().catch(() => { }), pause(3200)])]).then(open);
}
intro();
route(true);
document.fonts?.ready.then(() => labels($('#v-' + cur)));
addEventListener('load', () => setTimeout(() => order.forEach(load), 600));
}
