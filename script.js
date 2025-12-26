// Данные игры
let gameState = {
    team1Name: 'Синяя команда',
    team2Name: 'Красная команда',
    team1Score: 0,
    team2Score: 0,
    currentSubject: null,
    currentDifficulty: null,
    team1QuestionIndex: 0,
    team2QuestionIndex: 0,
    team1Answer: null,
    team2Answer: null,
    team1Questions: [],
    team2Questions: [],
    currentQuestion1: null,
    currentQuestion2: null,
    battleHistory: [],
    maxScore: 0,
    team1Combo: 0, // комбо для команды 1
    team2Combo: 0, // комбо для команды 2
    team1Shield: false, // щит для команды 1
    team2Shield: false, // щит для команды 2
    achievements: [], // достижения
    questionCount: 0 // счетчик вопросов для мини-игр
};

// Все вопросы по предметам
const questionsData = {
    chemistry: {
        easy: [
            {
                question: 'pH нейтральной среды при 25°C?',
                answers: ['0', '3', '7', '14'],
                correct: 'C'
            },
            {
                question: 'Формула поваренной соли:',
                answers: ['NaCl', 'KCl', 'CaCO₃', 'Na₂SO₄'],
                correct: 'A'
            },
            {
                question: 'Газ при реакции кислоты с металлом:',
                answers: ['O₂', 'H₂', 'N₂', 'Cl₂'],
                correct: 'B'
            },
            {
                question: 'Формула CO₂:',
                answers: ['Оксид углерода(II)', 'Оксид углерода(IV)', 'Метан', 'Окись угля'],
                correct: 'B'
            },
            {
                question: 'Кислая среда это pH …',
                answers: ['=7', '>7', '<7', '=14'],
                correct: 'C'
            },
            {
                question: 'Формула воды:',
                answers: ['H₂O', 'HO₂', 'H₂O₂', 'OH'],
                correct: 'A'
            },
            {
                question: 'Ион, задающий кислотность:',
                answers: ['Na⁺', 'Cl⁻', 'H⁺', 'OH⁻'],
                correct: 'C'
            },
            {
                question: 'Щёлочная среда содержит ионы …',
                answers: ['H⁺', 'Na⁺', 'OH⁻', 'Cl⁻'],
                correct: 'C'
            },
            {
                question: 'Нейтрализация даёт:',
                answers: ['Только кислоту', 'Соль и воду', 'Газ', 'Металл'],
                correct: 'B'
            },
            {
                question: 'Формула серной кислоты:',
                answers: ['H₂SO₃', 'H₂S', 'H₂SO₄', 'H₂S₂O₇'],
                correct: 'C'
            }
        ],
        hard: [
            {
                question: 'Переход твёрдого→газ без жидкости:',
                answers: ['Конденсация', 'Сублимация', 'Плавление', 'Десорбция'],
                correct: 'B'
            },
            {
                question: 'Связь общими парами электронов:',
                answers: ['Ионная', 'Ковалентная', 'Металлическая', 'Водородная'],
                correct: 'B'
            },
            {
                question: 'Число Авогадро ~',
                answers: ['6,02·10²³', '3,14', '9,81', '1,38·10⁻²³'],
                correct: 'A'
            },
            {
                question: 'Кислотный оксид:',
                answers: ['Na₂O', 'CaO', 'CO₂', 'CuO'],
                correct: 'C'
            },
            {
                question: 'pH нейтрального раствора:',
                answers: ['0', '3', '7', '14'],
                correct: 'C'
            },
            {
                question: 'Ионизационная энергия — это …',
                answers: ['Отрыв электрона', 'Энергия атома', 'Энергия связи', 'Свободная энергия'],
                correct: 'A'
            },
            {
                question: 'Диспропорционирование — это …',
                answers: ['Окисление', 'Восстановление', 'И то и другое для одного элемента', 'Гидролиз'],
                correct: 'C'
            },
            {
                question: 'Частица в кислотно-основных реакциях (Бренстед):',
                answers: ['e⁻', 'H⁺', 'n⁰', 'H₂'],
                correct: 'B'
            },
            {
                question: 'Раствор, где больше не растворяется вещество:',
                answers: ['Насыщенный', 'Ненасыщенный', 'Пересыщенный', 'Разбавленный'],
                correct: 'A'
            },
            {
                question: 'Тип реакции 2H₂+O₂→2H₂O:',
                answers: ['Разложения', 'Соединения', 'Обмена', 'Замещения'],
                correct: 'B'
            }
        ]
    },
    physics: {
        easy: [
            {
                question: 'Ближайшая к Солнцу планета:',
                answers: ['Земля', 'Марс', 'Меркурий', 'Венера'],
                correct: 'C'
            },
            {
                question: 'Сила притяжения к Земле:',
                answers: ['Магнитная', 'Трение', 'Сила тяжести', 'Упругость'],
                correct: 'C'
            },
            {
                question: 'Единица длины (СИ):',
                answers: ['м', 'кг', 'с', 'Н'],
                correct: 'A'
            },
            {
                question: 'Какое состояние имеет форму и объём:',
                answers: ['Газ', 'Жидкость', 'Плазма', 'Твёрдое'],
                correct: 'D'
            },
            {
                question: 'Спидометр показывает:',
                answers: ['Время', 'Массу', 'Скорость', 'Путь'],
                correct: 'C'
            },
            {
                question: 'Свойство сохранять движение:',
                answers: ['Трение', 'Инерция', 'Дифракция', 'Резонанс'],
                correct: 'B'
            },
            {
                question: 'Энергия положения тела над Землёй:',
                answers: ['Кинетическая', 'Потенциальная', 'Тепловая', 'Ядерная'],
                correct: 'B'
            },
            {
                question: 'Самый быстрый перенос:',
                answers: ['Звук', 'Свет', 'Ветер', 'Ток'],
                correct: 'B'
            },
            {
                question: 'Периодическое движение туда-обратно:',
                answers: ['Поступательное', 'Колебание', 'Падение', 'Равномерное'],
                correct: 'B'
            },
            {
                question: 'Притяжение тел во Вселенной:',
                answers: ['Электромагнетизм', 'Гравитация', 'Сильное', 'Слабое'],
                correct: 'B'
            }
        ],
        hard: [
            {
                question: 'Единица силы (СИ):',
                answers: ['Дж', 'Н', 'Вт', 'Па'],
                correct: 'B'
            },
            {
                question: '2-й закон Ньютона:',
                answers: ['F=ma', 'F=mv', 'F=mg', 'F=kx'],
                correct: 'A'
            },
            {
                question: 'Наибольшая частота:',
                answers: ['Радио', 'ИК', 'УФ', 'Гамма'],
                correct: 'D'
            },
            {
                question: 'Обозначение скорости света:',
                answers: ['g', 'h', 'c', 'k'],
                correct: 'C'
            },
            {
                question: 'g≈:',
                answers: ['1', '3,6', '9,8', '100'],
                correct: 'C'
            },
            {
                question: 'Уравнение идеального газа:',
                answers: ['Закон Ома', 'Бернулли', 'pV=νRT', 'Архимед'],
                correct: 'C'
            },
            {
                question: 'Изменение частоты при движении:',
                answers: ['Джоуля', 'Доплера', 'Фотоэффект', 'Холла'],
                correct: 'B'
            },
            {
                question: 'Мощность —',
                answers: ['F·s', 'A/t', 's/t', 'E/m'],
                correct: 'B'
            },
            {
                question: 'Кинетическая энергия связана с …',
                answers: ['Положением', 'Скоростью', 'Температурой', 'Давлением'],
                correct: 'B'
            },
            {
                question: 'Отклонение света на границе:',
                answers: ['Отражение', 'Преломление', 'Интерференция', 'Дифракция'],
                correct: 'B'
            }
        ]
    },
    biology: {
        easy: [
            {
                question: 'Основная единица жизни:',
                answers: ['Клетка', 'Орган', 'Ткань', 'Молекула'],
                correct: 'A'
            },
            {
                question: 'Орган, перекачивающий кровь:',
                answers: ['Лёгкие', 'Печень', 'Сердце', 'Почки'],
                correct: 'C'
            },
            {
                question: 'Организм, производящий кислород:',
                answers: ['Бактерия', 'Дерево', 'Рыба', 'Человек'],
                correct: 'B'
            },
            {
                question: 'Растение питается светом:',
                answers: ['Гетеротроф', 'Автотроф', 'Паразит', 'Хищник'],
                correct: 'B'
            },
            {
                question: 'Животное, которое дышит жабрами:',
                answers: ['Кошка', 'Лягушка', 'Рыба', 'Птица'],
                correct: 'C'
            },
            {
                question: 'Основной генетический материал:',
                answers: ['Белок', 'РНК', 'ДНК', 'Липид'],
                correct: 'C'
            },
            {
                question: 'Кровь человека красная из-за:',
                answers: ['Гемоглобина', 'Хлорофилла', 'Белка', 'Жира'],
                correct: 'A'
            },
            {
                question: 'Органы дыхания человека:',
                answers: ['Почки', 'Лёгкие', 'Печень', 'Желудок'],
                correct: 'B'
            },
            {
                question: 'Основной орган пищеварения:',
                answers: ['Печень', 'Желудок', 'Сердце', 'Кишечник'],
                correct: 'B'
            },
            {
                question: 'Процесс превращения гусеницы в бабочку:',
                answers: ['Метаморфоз', 'Деление', 'Рост', 'Эволюция'],
                correct: 'A'
            }
        ],
        hard: [
            {
                question: 'Фотосинтез происходит в:',
                answers: ['Митохондрии', 'Хлоропласте', 'Ядре', 'Рибосоме'],
                correct: 'B'
            },
            {
                question: 'Генотип — это:',
                answers: ['Внешний вид', 'Совокупность генов', 'Орган', 'Белки'],
                correct: 'B'
            },
            {
                question: 'Организм с двумя одинаковыми аллелями:',
                answers: ['Гетерозигота', 'Гомозигота', 'Гибрид', 'Мутант'],
                correct: 'B'
            },
            {
                question: 'Кровеносная система, где кровь проходит два круга:',
                answers: ['Простейшая', 'Двойная', 'Одиночная', 'Смешанная'],
                correct: 'B'
            },
            {
                question: 'Фермент, расщепляющий белки:',
                answers: ['Амилаза', 'Липаза', 'Пепсин', 'Мальтаза'],
                correct: 'C'
            },
            {
                question: 'Класс млекопитающих:',
                answers: ['Рептилии', 'Амфибии', 'Млекопитающие', 'Птицы'],
                correct: 'C'
            },
            {
                question: 'Энергия для жизнедеятельности берётся из:',
                answers: ['Воды', 'Солнечного света', 'Пищи', 'Воздуха'],
                correct: 'C'
            },
            {
                question: 'Орган, выделяющий мочу:',
                answers: ['Печень', 'Почка', 'Сердце', 'Лёгкие'],
                correct: 'B'
            },
            {
                question: 'Наследственность изучает:',
                answers: ['Эволюция', 'Генетика', 'Экология', 'Морфология'],
                correct: 'B'
            },
            {
                question: 'Скелет птицы лёгкий из-за:',
                answers: ['Воздушных мешков', 'Толстых костей', 'Плотных мышц', 'Жировой ткани'],
                correct: 'A'
            }
        ]
    },
    history: {
        easy: [
            {
                question: 'Кто первый президент США?',
                answers: ['Джордж Вашингтон', 'Авраам Линкольн', 'Томас Джефферсон', 'Барак Обама'],
                correct: 'A'
            },
            {
                question: 'Великая Французская революция началась в:',
                answers: ['1789', '1776', '1804', '1799'],
                correct: 'A'
            },
            {
                question: 'Стена, разделявшая Берлин:',
                answers: ['Берлинская', 'Китайская', 'Ватиканская', 'Альпийская'],
                correct: 'A'
            },
            {
                question: 'Основатель Монгольской империи:',
                answers: ['Чингисхан', 'Аттила', 'Темуджин', 'Хубилай'],
                correct: 'A'
            },
            {
                question: 'Великие географические открытия начались в:',
                answers: ['15 веке', '12 веке', '18 веке', '19 веке'],
                correct: 'A'
            },
            {
                question: 'Куликовская битва произошла в:',
                answers: ['1380', '1240', '1410', '1500'],
                correct: 'A'
            },
            {
                question: 'Римская республика стала империей при:',
                answers: ['Цезаре', 'Октавиане Августе', 'Нероне', 'Траяне'],
                correct: 'B'
            },
            {
                question: 'Кто открыл Америку в 1492 году?',
                answers: ['Колумб', 'Васко да Гама', 'Магеллан', 'Кортес'],
                correct: 'A'
            },
            {
                question: 'Первая мировая война началась в:',
                answers: ['1914', '1939', '1905', '1920'],
                correct: 'A'
            },
            {
                question: 'Наполеон был коронован императором в:',
                answers: ['1804', '1799', '1812', '1815'],
                correct: 'A'
            }
        ],
        hard: [
            {
                question: 'Причина Столетней войны:',
                answers: ['Престол Франции', 'Торговля', 'Религия', 'Территории'],
                correct: 'A'
            },
            {
                question: 'Реформа Петра I:',
                answers: ['Создание флота', 'Религиозная реформа', 'Крестовые походы', 'Библиотека'],
                correct: 'A'
            },
            {
                question: 'Великая Октябрьская социалистическая революция:',
                answers: ['1917', '1905', '1922', '1939'],
                correct: 'A'
            },
            {
                question: 'Первый Конституционный документ Англии:',
                answers: ['Магна Карта', 'Билль о правах', 'Хартия', 'Парламент'],
                correct: 'A'
            },
            {
                question: 'Кто написал «Историю государства Российского»?',
                answers: ['Соловьёв', 'Карамзин', 'Толстой', 'Пушкин'],
                correct: 'B'
            },
            {
                question: 'Великий шелковый путь соединял:',
                answers: ['Китай и Европу', 'Африку и Америку', 'Индию и Австралию', 'Японию и Корею'],
                correct: 'A'
            },
            {
                question: 'Римский император, построивший Колизей:',
                answers: ['Тит', 'Веспасиан', 'Август', 'Нерон'],
                correct: 'B'
            },
            {
                question: 'Основная причина Революции 1905 года:',
                answers: ['Неурожай', 'Русско-японская война', 'Чума', 'Измены царя'],
                correct: 'B'
            },
            {
                question: 'Кто написал «Историю Рима»?',
                answers: ['Тит Ливий', 'Гомер', 'Платон', 'Цицерон'],
                correct: 'A'
            },
            {
                question: 'Последствия Вестфальского мира:',
                answers: ['Окончание Тридцатилетней войны', 'Начало Наполеоновских войн', 'Открытие Америки', 'Крестовые походы'],
                correct: 'A'
            }
        ]
    },
    russian: {
        easy: [
            {
                question: 'Буква, обозначающая звук «ш»:',
                answers: ['ш', 'щ', 'с', 'ч'],
                correct: 'A'
            },
            {
                question: 'Синоним к слову «быстрый»:',
                answers: ['медленный', 'скорый', 'тяжёлый', 'легкий'],
                correct: 'B'
            },
            {
                question: 'Какое слово существительное:',
                answers: ['бежать', 'стол', 'красивый', 'быстро'],
                correct: 'B'
            },
            {
                question: 'Основной член предложения:',
                answers: ['Подлежащее', 'Обстоятельство', 'Определение', 'Союз'],
                correct: 'A'
            },
            {
                question: 'Написание «не с глаголами»:',
                answers: ['раздельно', 'слитно', 'через дефис', 'по-разному'],
                correct: 'A'
            },
            {
                question: 'Род существительных «книга»:',
                answers: ['мужской', 'женский', 'средний', 'неопределённый'],
                correct: 'B'
            },
            {
                question: 'Какой знак препинания ставится в конце вопроса:',
                answers: ['!', '.', '?'],
                correct: 'C'
            },
            {
                question: 'Слова «высокий», «глубокий» — это:',
                answers: ['Глаголы', 'Прилагательные', 'Существительные', 'Наречия'],
                correct: 'B'
            },
            {
                question: 'Что такое союз:',
                answers: ['Часть речи для связи слов', 'Часть речи с окончанием', 'Существительное', 'Глагол'],
                correct: 'A'
            },
            {
                question: 'Ударение в слове «молоко» падает на:',
                answers: ['мо', 'ло', 'ко'],
                correct: 'C'
            }
        ],
        hard: [
            {
                question: 'Причастие — это:',
                answers: ['Имя существительное', 'Глагол, обозначающий признак по действию', 'Наречие', 'Прилагательное'],
                correct: 'B'
            },
            {
                question: 'В каком слове есть парный согласный в конце:',
                answers: ['дуб', 'лес', 'стол', 'камень'],
                correct: 'B'
            },
            {
                question: 'Морфема «-ость» в слове «красота» — это:',
                answers: ['приставка', 'суффикс', 'окончание', 'корень'],
                correct: 'B'
            },
            {
                question: 'Сложносочинённое предложение соединяет:',
                answers: ['Слова', 'Главные члены', 'Простые предложения', 'Слова с предлогом'],
                correct: 'C'
            },
            {
                question: 'Безударная гласная в корне проверяется:',
                answers: ['ударением', 'слогом', 'словом', 'падежом'],
                correct: 'A'
            },
            {
                question: 'Род имён существительных «пламя»:',
                answers: ['мужской', 'женский', 'средний'],
                correct: 'C'
            },
            {
                question: 'Что такое деепричастие:',
                answers: ['Признак действия', 'Вспомогательный глагол', 'Часть речи, обозначающая добавочное действие'],
                correct: 'C'
            },
            {
                question: 'Правописание «не» с прилагательными:',
                answers: ['Слитно, если без противопоставления', 'Всегда слитно', 'Раздельно', 'По желанию'],
                correct: 'A'
            },
            {
                question: 'Обособленные члены предложения выделяются:',
                answers: ['запятыми', 'точкой', 'тире', 'скобками'],
                correct: 'A'
            },
            {
                question: 'Слово «идущий» — это:',
                answers: ['Причастие', 'Глагол', 'Прилагательное', 'Наречие'],
                correct: 'A'
            }
        ]
    },
    kyrgyz: {
        easy: [
            {
                question: 'Сөздүн мааниси "үй" деген эмне?',
                answers: ['Үй', 'Мектеп', 'Дүкөн', 'Музей'],
                correct: 'A'
            },
            {
                question: '"Ата" ким?',
                answers: ['Бала', 'Ата', 'Эне', 'Дос'],
                correct: 'B'
            },
            {
                question: 'Сөздүн туура жазылышы:',
                answers: ['балдар', 'балдарр', 'балдaр', 'бaлдар'],
                correct: 'A'
            },
            {
                question: '"Жашыл" кандай түстү билдирет?',
                answers: ['Көк', 'Жашыл', 'Кызыл', 'Сары'],
                correct: 'B'
            },
            {
                question: 'Сөз кайсы бөлүк?:',
                answers: ['Аталыш', 'Сөздүк', 'Сөз', 'Сан'],
                correct: 'C'
            },
            {
                question: '"Суу" — бул эмне?',
                answers: ['Жидкость', 'Су', 'Жашоо', 'Тамак'],
                correct: 'B'
            },
            {
                question: '"Мен китеп окуйм" — кайсы убакытта?',
                answers: ['Өткөн', 'Учурдагы', 'Келерки', 'Эч'],
                correct: 'B'
            },
            {
                question: 'Синоним "жакшы":',
                answers: ['жаман', 'сонун', 'ортого', 'жамгыр'],
                correct: 'B'
            },
            {
                question: '"Ата-эне" — кайсы сөздөрдүн бирикмеси?',
                answers: ['Эки сөз', 'Бир сөз', 'Сөз топтому', 'Сөз айкалышы'],
                correct: 'A'
            },
            {
                question: '"Китеп" — кайсы сөздүн түрү?',
                answers: ['Аталыш', 'Сындык', 'Этик', 'Наречие'],
                correct: 'A'
            }
        ],
        hard: [
            {
                question: '"Башка" — кайсы сөздүн түрү?',
                answers: ['Сындык', 'Аталыш', 'Этик', 'Сан'],
                correct: 'A'
            },
            {
                question: 'Төмөндөгү сөздөрдүн кайсысы көптүк:',
                answers: ['балдар', 'бала', 'балдарым', 'балдарга'],
                correct: 'A'
            },
            {
                question: 'Эсептик формалар кайсыны көрсөтөт?:',
                answers: ['Сан', 'Жыныс', 'Убакыт', 'Бардык'],
                correct: 'A'
            },
            {
                question: 'Сөз кайсы грамматикалык категорияга таандык?:',
                answers: ['Этик', 'Сындык', 'Аталыш', 'Наречие'],
                correct: 'A'
            },
            {
                question: 'Көптүк форма кантип түзүлөт?:',
                answers: ['-лар/-лер кошуп', '-нин кошуп', '-га/-ге кошуп', '-с кошуп'],
                correct: 'A'
            },
            {
                question: 'Туура сөз айкалышы:',
                answers: ['кара-жашыл', 'кара жашыл', 'кара, жашыл', 'кара/жашыл'],
                correct: 'A'
            },
            {
                question: 'Сөздүн тамыры "китептерде" кайсы?:',
                answers: ['китеп', 'терде', 'китептер', 'де'],
                correct: 'A'
            },
            {
                question: 'Эсептик санды аныктоо:',
                answers: ['Бирдик', 'Көптүк', 'Орто', 'Жеке'],
                correct: 'B'
            },
            {
                question: 'Даярдык формасы кайсы?:',
                answers: ['Окуйт', 'Окуган', 'Окуйм', 'Окуйт экен'],
                correct: 'B'
            },
            {
                question: 'Сөз кайсы категорияга таандык?:',
                answers: ['Наречие', 'Этик', 'Сындык', 'Аталыш'],
                correct: 'D'
            }
        ]
    },
    it: {
        easy: [
            {
                question: 'What is a computer?',
                answers: ['A book', 'An electronic device', 'A game', 'A phone'],
                correct: 'B'
            },
            {
                question: 'What does CPU stand for?',
                answers: ['Central Program Unit', 'Computer Personal Unit', 'Central Processing Unit', 'Control Processing Unit'],
                correct: 'C'
            },
            {
                question: 'What is hardware?',
                answers: ['Programs', 'Internet', 'Physical parts of a computer', 'Files'],
                correct: 'C'
            },
            {
                question: 'What is software?',
                answers: ['Keyboard', 'Monitor', 'Programs', 'Mouse'],
                correct: 'C'
            },
            {
                question: 'What does RAM stand for?',
                answers: ['Random Access Memory', 'Read Access Memory', 'Real Active Memory', 'Run All Memory'],
                correct: 'A'
            },
            {
                question: 'What is the Internet?',
                answers: ['A computer', 'A program', 'A global network', 'A virus'],
                correct: 'C'
            },
            {
                question: 'What is a mouse used for?',
                answers: ['Typing', 'Printing', 'Moving the cursor', 'Saving files'],
                correct: 'C'
            },
            {
                question: 'What does USB mean?',
                answers: ['Universal System Block', 'United Serial Bus', 'Universal Serial Bus', 'User System Base'],
                correct: 'C'
            },
            {
                question: 'What is a file?',
                answers: ['A device', 'A program', 'Stored information', 'A virus'],
                correct: 'C'
            },
            {
                question: 'What is an operating system?',
                answers: ['A game', 'Hardware', 'Software that controls the computer', 'Internet'],
                correct: 'C'
            }
        ],
        hard: [
            {
                question: 'What is the main function of the CPU?',
                answers: ['Store files', 'Process data', 'Show images', 'Print documents'],
                correct: 'B'
            },
            {
                question: 'What is the difference between hardware and software?',
                answers: ['No difference', 'Hardware is digital', 'Software is physical', 'Hardware is physical, software is digital'],
                correct: 'D'
            },
            {
                question: 'What is a network?',
                answers: ['One computer', 'A program', 'Connected computers', 'A virus'],
                correct: 'C'
            },
            {
                question: 'What is cloud storage?',
                answers: ['Saving data on paper', 'Saving data on a flash drive', 'Saving data on the Internet', 'Saving data in RAM'],
                correct: 'C'
            },
            {
                question: 'What is a computer virus?',
                answers: ['Hardware problem', 'Useful program', 'Harmful program', 'Operating system'],
                correct: 'C'
            },
            {
                question: 'What is programming?',
                answers: ['Playing games', 'Writing instructions for a computer', 'Using the Internet', 'Typing text'],
                correct: 'B'
            },
            {
                question: 'What is a browser used for?',
                answers: ['Writing code', 'Watching TV', 'Accessing websites', 'Printing'],
                correct: 'C'
            },
            {
                question: 'What is an input device?',
                answers: ['Monitor', 'Printer', 'Keyboard', 'Speaker'],
                correct: 'C'
            },
            {
                question: 'What is an output device?',
                answers: ['Mouse', 'Keyboard', 'Monitor', 'Flash drive'],
                correct: 'C'
            },
            {
                question: 'What does IT stand for?',
                answers: ['Internet Technology', 'Information Technology', 'Intelligent Tool', 'Integrated Type'],
                correct: 'B'
            }
        ]
    }
};

// Переключение экранов
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('startMainBtn').addEventListener('click', () => {
        showScreen('teamSelection');
    });

    document.getElementById('startBtn').addEventListener('click', () => {
        const team1Name = document.getElementById('team1Name').value || 'Синяя команда';
        const team2Name = document.getElementById('team2Name').value || 'Красная команда';
        gameState.team1Name = team1Name;
        gameState.team2Name = team2Name;
        showScreen('subjectSelection');
    });

    document.querySelectorAll('.subject-card').forEach(card => {
        card.addEventListener('click', () => {
            gameState.currentSubject = card.dataset.subject;
            showScreen('difficultySelection');
        });
    });

    document.querySelectorAll('.difficulty-card').forEach(card => {
        card.addEventListener('click', () => {
            gameState.currentDifficulty = card.dataset.difficulty;
            startGame();
        });
    });

    document.getElementById('restartBtn').addEventListener('click', () => {
        resetGame();
        showScreen('mainScreen');
    });

    const feedbackClose = document.getElementById('feedbackClose');
    if (feedbackClose) {
        feedbackClose.addEventListener('click', () => {
            document.getElementById('feedbackContainer').style.display = 'none';
        });
    }
});

// Начало игры
function startGame() {
    const allQuestions = [...questionsData[gameState.currentSubject][gameState.currentDifficulty]];
    
    gameState.team1Questions = shuffleArray([...allQuestions]);
    gameState.team2Questions = shuffleArray([...allQuestions]);
    
    gameState.team1QuestionIndex = 0;
    gameState.team2QuestionIndex = 0;
    gameState.team1Score = 0;
    gameState.team2Score = 0;
    gameState.battleHistory = [];
    gameState.team1Combo = 0;
    gameState.team2Combo = 0;
    gameState.team1Shield = false;
    gameState.team2Shield = false;
    gameState.questionCount = 0;
    
    const pointsPerQuestion = gameState.currentDifficulty === 'easy' ? 5 : 10;
    gameState.maxScore = allQuestions.length * pointsPerQuestion;
    
    document.getElementById('team1Display').textContent = gameState.team1Name;
    document.getElementById('team2Display').textContent = gameState.team2Name;
    
    updateLeaderboard();
    document.getElementById('historyContent').innerHTML = '';
    
    showScreen('gameScreen');
    loadQuestion();
}

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function loadQuestion() {
    if (gameState.team1QuestionIndex >= gameState.team1Questions.length || 
        gameState.team2QuestionIndex >= gameState.team2Questions.length) {
        endGame();
        return;
    }

    const question1 = gameState.team1Questions[gameState.team1QuestionIndex];
    const question2 = gameState.team2Questions[gameState.team2QuestionIndex];
    
    gameState.team1Answer = null;
    gameState.team2Answer = null;

    document.querySelectorAll('.answer-option').forEach(opt => {
        opt.classList.remove('selected', 'correct', 'incorrect');
    });

    document.getElementById('questionText1').textContent = `${gameState.team1Name}: ${question1.question}`;
    document.getElementById('questionText2').textContent = `${gameState.team2Name}: ${question2.question}`;

    document.getElementById('answer1A').textContent = question1.answers[0];
    document.getElementById('answer1B').textContent = question1.answers[1];
    document.getElementById('answer1C').textContent = question1.answers[2];
    document.getElementById('answer1D').textContent = question1.answers[3] || '';

    document.getElementById('answer2A').textContent = question2.answers[0];
    document.getElementById('answer2B').textContent = question2.answers[1];
    document.getElementById('answer2C').textContent = question2.answers[2];
    document.getElementById('answer2D').textContent = question2.answers[3] || '';

    gameState.currentQuestion1 = question1;
    gameState.currentQuestion2 = question2;

    document.querySelectorAll('.answer-option').forEach(option => {
        option.addEventListener('click', handleAnswer);
    });
}

function handleAnswer(event) {
    const option = event.currentTarget;
    const team = parseInt(option.dataset.team);
    const answer = option.dataset.answer;

    if (team === 1 && gameState.team1Answer === null) {
        gameState.team1Answer = answer;
        document.querySelectorAll(`[data-team="1"]`).forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
    } else if (team === 2 && gameState.team2Answer === null) {
        gameState.team2Answer = answer;
        document.querySelectorAll(`[data-team="2"]`).forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
    }

    if (gameState.team1Answer !== null && gameState.team2Answer !== null) {
        setTimeout(() => checkAnswers(), 500);
    }
}

function checkAnswers() {
    const question1 = gameState.currentQuestion1;
    const question2 = gameState.currentQuestion2;
    
    const team1Correct = gameState.team1Answer === question1.correct;
    const team2Correct = gameState.team2Answer === question2.correct;

    document.querySelectorAll('.answer-option[data-team="1"]').forEach(opt => {
        if (opt.dataset.answer === question1.correct) opt.classList.add('correct');
        else if (opt.dataset.answer === gameState.team1Answer && !team1Correct) opt.classList.add('incorrect');
    });

    document.querySelectorAll('.answer-option[data-team="2"]').forEach(opt => {
        if (opt.dataset.answer === question2.correct) opt.classList.add('correct');
        else if (opt.dataset.answer === gameState.team2Answer && !team2Correct) opt.classList.add('incorrect');
    });

    document.querySelectorAll('.answer-option').forEach(option => {
        option.replaceWith(option.cloneNode(true));
    });

    setTimeout(() => animateBattle(team1Correct, team2Correct), 1000);
}

function animateBattle(team1Correct, team2Correct) {
    const blueTanks = document.querySelectorAll('.blue-tank');
    const redTanks = document.querySelectorAll('.red-tank');
    const battlefield = document.querySelector('.battlefield');

    [...blueTanks, ...redTanks].forEach(tank => {
        tank.classList.remove('attack', 'hit', 'clash', 'power-up', 'combo-attack', 'shield-active');
    });

    const pointsPerQuestion = gameState.currentDifficulty === 'easy' ? 5 : 10;
    
    if (team1Correct) gameState.team1Combo++; else gameState.team1Combo = 0;
    if (team2Correct) gameState.team2Combo++; else gameState.team2Combo = 0;

    let team1Multiplier = 1;
    let team2Multiplier = 1;
    
    if (gameState.team1Combo >= 5) {
        team1Multiplier = 2;
        blueTanks.forEach(t => t.classList.add('combo-attack'));
        showComboEffect(battlefield, 'blue', gameState.team1Combo);
    } else if (gameState.team1Combo >= 3) {
        team1Multiplier = 1.5;
        blueTanks.forEach(t => t.classList.add('power-up'));
    }
    
    if (gameState.team2Combo >= 5) {
        team2Multiplier = 2;
        redTanks.forEach(t => t.classList.add('combo-attack'));
        showComboEffect(battlefield, 'red', gameState.team2Combo);
    } else if (gameState.team2Combo >= 3) {
        team2Multiplier = 1.5;
        redTanks.forEach(t => t.classList.add('power-up'));
    }

    const team1ShieldActive = gameState.team1Shield;
    const team2ShieldActive = gameState.team2Shield;

    if (team1Correct && team2Correct) {
        blueTanks.forEach(t => t.classList.add('clash', 'power-up'));
        redTanks.forEach(t => t.classList.add('clash', 'power-up'));
        createEpicClash(battlefield);
        gameState.team1Score += Math.floor(pointsPerQuestion * team1Multiplier);
        gameState.team2Score += Math.floor(pointsPerQuestion * team2Multiplier);
    } else if (team1Correct && !team2Correct) {
        if (team2ShieldActive) {
            redTanks.forEach(t => t.classList.add('shield-active'));
            createShieldBlock(battlefield, 'red');
        } else {
            blueTanks.forEach(t => t.classList.add('attack', 'power-up'));
            redTanks.forEach(t => t.classList.add('hit'));
            createEpicAttack(battlefield, 'blue', 'right');
        }
        gameState.team1Score += Math.floor(pointsPerQuestion * team1Multiplier);
    } else if (!team1Correct && team2Correct) {
        if (team1ShieldActive) {
            blueTanks.forEach(t => t.classList.add('shield-active'));
            createShieldBlock(battlefield, 'blue');
        } else {
            redTanks.forEach(t => t.classList.add('attack', 'power-up'));
            blueTanks.forEach(t => t.classList.add('hit'));
            createEpicAttack(battlefield, 'red', 'left');
        }
        gameState.team2Score += Math.floor(pointsPerQuestion * team2Multiplier);
    } else {
        createSwordClash(battlefield);
    }

    addToBattleHistory(team1Correct, team2Correct);
    checkAchievements();
    updateScores();
    updateLeaderboard();
    updateProgressBars();

    gameState.team1Shield = false;
    gameState.team2Shield = false;

    // Автоматический переход к следующему вопросу через 3 секунды
    setTimeout(() => {
        handleNextRound();
    }, 3000);
}

// Логика автоматического перехода
function handleNextRound() {
    gameState.team1QuestionIndex++;
    gameState.team2QuestionIndex++;
    gameState.questionCount++;

    if (gameState.questionCount % 5 === 0 && gameState.questionCount > 0) {
        triggerMiniGame();
    }

    if (gameState.team1QuestionIndex >= gameState.team1Questions.length ||
        gameState.team2QuestionIndex >= gameState.team2Questions.length) {
        endGame();
    } else {
        loadQuestion();
    }
}

function createEpicClash(battlefield) {
    const explosion = document.createElement('div');
    explosion.className = 'explosion';
    explosion.style.left = '50%'; explosion.style.top = '50%';
    battlefield.appendChild(explosion);
    setTimeout(() => explosion.remove(), 1500);
}

function createEpicAttack(battlefield, color, direction) {
    const targetX = direction === 'right' ? 75 : 25;
    const explosion = document.createElement('div');
    explosion.className = 'explosion';
    explosion.style.left = targetX + '%'; explosion.style.top = '50%';
    battlefield.appendChild(explosion);
    setTimeout(() => explosion.remove(), 1000);
}

function createShieldBlock(battlefield, color) {
    const shield = document.createElement('div');
    shield.className = `shield-effect ${color}-shield`;
    shield.style.left = color === 'blue' ? '25%' : '75%';
    battlefield.appendChild(shield);
    setTimeout(() => shield.remove(), 1500);
}

function createSwordClash(battlefield) {
    const dust = document.createElement('div');
    dust.className = 'dust-cloud';
    dust.style.left = '50%';
    battlefield.appendChild(dust);
    setTimeout(() => dust.remove(), 2000);
}

function showComboEffect(battlefield, color, comboCount) {
    const comboText = document.createElement('div');
    comboText.className = 'combo-text';
    comboText.textContent = `COMBO x${comboCount}!`;
    comboText.style.color = color === 'blue' ? '#3b82f6' : '#dc2626';
    comboText.style.left = color === 'blue' ? '25%' : '75%';
    battlefield.appendChild(comboText);
    setTimeout(() => comboText.remove(), 2000);
}

function addToBattleHistory(team1Correct, team2Correct) {
    const historyContent = document.getElementById('historyContent');
    const card = document.createElement('div');
    card.className = 'history-card';
    let text = (team1Correct && team2Correct) ? 'Обе верно' : (team1Correct ? `${gameState.team1Name} победил` : (team2Correct ? `${gameState.team2Name} победил` : 'Обе неверно'));
    card.textContent = `Раунд ${gameState.battleHistory.length + 1}: ${text}`;
    historyContent.appendChild(card);
    gameState.battleHistory.push({ team1Correct, team2Correct });
}

function checkAchievements() {
    if (gameState.team1Combo === 5 && !gameState.achievements.includes('c5_1')) {
        showAchievement({name: '5 в ряд!', team: 1});
        gameState.achievements.push('c5_1');
    }
}

function showAchievement(achievement) {
    const div = document.createElement('div');
    div.className = 'achievement-popup';
    div.innerHTML = `🏆 ${achievement.name} - ${gameState[`team${achievement.team}Name`]}`;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 3000);
}

function updateLeaderboard() {
    document.getElementById('leaderScore1').textContent = gameState.team1Score;
    document.getElementById('leaderScore2').textContent = gameState.team2Score;
}

function updateProgressBars() {
    const p1 = (gameState.team1Score / gameState.maxScore) * 100;
    const p2 = (gameState.team2Score / gameState.maxScore) * 100;
    document.getElementById('progress1').style.width = Math.min(p1, 100) + '%';
    document.getElementById('progress2').style.width = Math.min(p2, 100) + '%';
}

function triggerMiniGame() {
    const miniGame = document.createElement('div');
    miniGame.className = 'mini-game';
    miniGame.innerHTML = `<div class="mini-game-content"><h2>🎮 БОНУС!</h2><button id="mgs">НАЧАТЬ</button></div>`;
    document.body.appendChild(miniGame);
    document.getElementById('mgs').onclick = () => miniGame.remove();
}

function updateScores() {
    document.getElementById('score1').textContent = gameState.team1Score;
    document.getElementById('score2').textContent = gameState.team2Score;
}

function endGame() {
    const winner = gameState.team1Score > gameState.team2Score ? gameState.team1Name : (gameState.team2Score > gameState.team1Score ? gameState.team2Name : 'Ничья');
    document.getElementById('winnerName').textContent = winner;
    showScreen('victoryScreen');
}

function resetGame() {
    gameState.team1Score = 0; gameState.team2Score = 0;
    gameState.team1QuestionIndex = 0; gameState.team2QuestionIndex = 0;
    gameState.questionCount = 0;
}