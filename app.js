const FAMILY_PROFILES = [
  {
    name: 'Дмитрий',
    role: 'отец, 39',
    detail: 'руководитель проектов, авто и семейный бюджет',
    signal: 'ТО через 5 дней',
  },
  {
    name: 'Алёна',
    role: 'мать, 37',
    detail: 'ДМС, здоровье, семейный календарь',
    signal: 'температура 37,8',
  },
  {
    name: 'Миша',
    role: 'сын, 10',
    detail: 'школа, кружки, детский профиль',
    signal: 'каникулы через 6 недель',
  },
  {
    name: 'Валентина',
    role: 'бабушка, 68',
    detail: 'амулет здоровья, лекарства, доверенный доступ',
    signal: 'низкая активность утром',
  },
];

const SERVICES = [
  'Сбер ID',
  'СберБанк Онлайн',
  'СберСпасибо',
  'SberPay',
  'СберЗдоровье',
  'Купер',
  'Самокат',
  'Мегамаркет',
  'СберАвто',
  'СберПрайм',
  'Okko',
  'Звук',
];

const SCENARIOS = [
  {
    id: 'today',
    title: 'Что сегодня важного?',
    question: 'Аура, что сегодня важного?',
    keywords: ['сегодня', 'важного', 'брифинг', 'главное', 'день'],
    lead: 'Семейный брифинг',
    answer:
      'Сегодня четыре важных сигнала. У Алёны третий день повышенная температура по данным кольца: можно записаться на онлайн-консультацию по ДМС. У Дмитрия через 5 дней ТО автомобиля, продукты для недели заканчиваются: Купер дешевле на 430 рублей с учётом бонусов, Самокат быстрее. Через 3 дня списание СберПрайм, а Okko почти не использовался.',
    cta: 'Открыть план дня',
    cards: [
      { label: 'Здоровье', value: '37,8°C', detail: 'предложить ДМС-консультацию', tone: 'warning' },
      { label: 'Авто', value: 'ТО через 5 дней', detail: 'подготовлена запись в сервис', tone: 'info' },
      { label: 'Продукты', value: '-12 позиций', detail: 'корзина на неделю готова', tone: 'success' },
      { label: 'Подписки', value: '3 дня', detail: 'проверить выгоду СберПрайм', tone: 'neutral' },
    ],
    memory: ['ДМС Алёны', 'история заказов', 'пробег авто', 'подписки семьи'],
  },
  {
    id: 'health',
    title: 'Здоровье и ДМС',
    question: 'Запиши Алёну на консультацию по ДМС',
    keywords: ['здоровье', 'дмс', 'температура', 'врач', 'консультация', 'алёна', 'чекап', 'чек-ап'],
    lead: 'Здоровье без лишней тревоги',
    answer:
      'У Алёны повышенная температура и ухудшение восстановления по кольцу. В ДМС доступна онлайн-консультация сегодня в 18:40 и очный чек-ап завтра утром. Я подготовила запись, но медицинские детали останутся видны только Алёне. Подтвердить консультацию?',
    cta: 'Подтвердить запись',
    cards: [
      { label: 'Сигнал кольца', value: '37,8°C', detail: 'выше личной нормы 3-й день', tone: 'warning' },
      { label: 'ДМС', value: 'доступно', detail: 'онлайн-консультация 18:40', tone: 'success' },
      { label: 'Приватность', value: 'личный доступ', detail: 'детали скрыты от семьи', tone: 'info' },
    ],
    memory: ['профиль Алёны', 'ДМС', 'умное кольцо', 'семейный календарь'],
  },
  {
    id: 'groceries',
    title: 'Продукты',
    question: 'Собери продуктовую корзину на неделю',
    keywords: ['продукт', 'корзин', 'купер', 'самокат', 'еда', 'доставк', 'покупк', 'мегамаркет'],
    lead: 'Умная корзина',
    answer:
      'Я собрала корзину на неделю по привычкам семьи: молоко, яйца, овощи, корм, бытовая химия и школьные перекусы для Миши. Купер дешевле на 430 рублей с учётом бонусов Спасибо, Самокат привезёт быстрее на 42 минуты. Рекомендую Купер, если доставка до 20:00 подходит.',
    cta: 'Показать корзину',
    cards: [
      { label: 'Корзина', value: '12 позиций', detail: 'по истории заказов семьи', tone: 'success' },
      { label: 'Экономия', value: '430 ₽', detail: 'с учётом бонусов Спасибо', tone: 'success' },
      { label: 'Скорость', value: '42 мин', detail: 'преимущество Самоката', tone: 'info' },
    ],
    memory: ['история заказов', 'любимые бренды', 'детский профиль', 'бонусы Спасибо'],
  },
  {
    id: 'finance',
    title: 'Финансы',
    question: 'Что у нас по платежам и бюджету?',
    keywords: ['финанс', 'бюджет', 'платеж', 'ипотек', 'траты', 'деньги', 'остаток', 'подписк'],
    lead: 'Семейный финансовый контроль',
    answer:
      'Через 9 дней ипотечный платёж, через 12 дней страховка авто. Если оставить текущий темп трат, свободный остаток будет ниже обычного на 18%. Я могу предложить три действия: оплатить ЖКУ позже в пределах срока, использовать бонусы на продукты и проверить две редко используемые подписки.',
    cta: 'Открыть бюджет',
    cards: [
      { label: 'Ипотека', value: '9 дней', detail: 'платёж в календаре семьи', tone: 'warning' },
      { label: 'Страховка авто', value: '12 дней', detail: 'подготовить продление', tone: 'info' },
      { label: 'Прогноз', value: '-18%', detail: 'свободный остаток ниже нормы', tone: 'warning' },
    ],
    memory: ['СберБанк Онлайн', 'СберКарта', 'автоплатежи', 'подписки'],
  },
  {
    id: 'car',
    title: 'Автомобиль',
    question: 'Проверь автомобиль и ТО',
    keywords: ['авто', 'машин', 'то', 'сервис', 'страховк', 'пробег', 'андроид авто'],
    lead: 'Проактивное обслуживание авто',
    answer:
      'Android Auto передал пробег: до рекомендованного ТО осталось 800 километров. Я сверила календарь Дмитрия, страховку и семейные поездки. Есть окно в субботу в 11:30, сервис рядом с домом, возможна скидка по партнёрскому предложению. Подготовить запись?',
    cta: 'Подготовить запись',
    cards: [
      { label: 'Пробег до ТО', value: '800 км', detail: 'сигнал из автомобиля', tone: 'warning' },
      { label: 'Окно', value: 'сб 11:30', detail: 'подходит календарю Дмитрия', tone: 'success' },
      { label: 'Полис', value: 'активен', detail: 'страховка проверена', tone: 'info' },
    ],
    memory: ['пробег', 'календарь Дмитрия', 'полис', 'СберАвто'],
  },
  {
    id: 'subscriptions',
    title: 'Подписки',
    question: 'Проверь подписки и развлечения',
    keywords: ['подписк', 'сберпрайм', 'okko', 'окко', 'звук', 'кино', 'музык'],
    lead: 'Подписки без лишних списаний',
    answer:
      'СберПрайм списывается через 3 дня. За месяц Okko использовал только один профиль, Звук слушали чаще всего в детском режиме. Я не меняю подписки автоматически, но могу показать экономичный вариант и отметить, какие сервисы реально используются.',
    cta: 'Сравнить подписки',
    cards: [
      { label: 'СберПрайм', value: '3 дня', detail: 'следующее списание', tone: 'neutral' },
      { label: 'Okko', value: '1 профиль', detail: 'низкое семейное использование', tone: 'warning' },
      { label: 'Звук', value: 'активен', detail: 'детский режим Миши', tone: 'success' },
    ],
    memory: ['подписки', 'профили просмотра', 'детский режим', 'платежи'],
  },
  {
    id: 'grandmother',
    title: 'Бабушка',
    question: 'Проверь самочувствие бабушки',
    keywords: ['бабуш', 'валентина', 'лекарств', 'активность', 'амулет', 'пожил'],
    lead: 'Забота с согласием',
    answer:
      'У Валентины ниже обычного утренняя активность, а лекарство в расписании не отмечено. По её согласию я могу мягко напомнить о препарате и предложить Алёне позвонить. Это не тревожный режим, просто заботливый контроль.',
    cta: 'Позвонить Валентине',
    cards: [
      { label: 'Активность', value: 'ниже нормы', detail: 'сигнал амулета', tone: 'warning' },
      { label: 'Лекарство', value: 'не отмечено', detail: 'напомнить без тревоги', tone: 'info' },
      { label: 'Согласие', value: 'выдано', detail: 'доверенный доступ Алёны', tone: 'success' },
    ],
    memory: ['профиль Валентины', 'амулет', 'расписание лекарств', 'доверенный доступ'],
  },
  {
    id: 'privacy',
    title: 'Приватность',
    question: 'Где хранятся данные семьи?',
    keywords: ['приват', 'данные', 'локально', 'память', 'безопасн', 'хран', 'rag'],
    lead: 'Local-first архитектура',
    answer:
      'Семейная память хранится локально на устройстве: профили, события, документы и RAG-индекс. Облако используется только для разрешённых запросов к сервисам и обновлений. Каждое действие записывается в журнал, а медицинские и финансовые данные разделены по ролям.',
    cta: 'Показать память',
    cards: [
      { label: 'Память', value: 'локально', detail: 'RAG-индекс на устройстве', tone: 'success' },
      { label: 'Согласия', value: 'по ролям', detail: 'семейный доступ разделён', tone: 'info' },
      { label: 'Журнал', value: 'включён', detail: 'каждое действие объяснимо', tone: 'neutral' },
    ],
    memory: ['локальная БД', 'векторный индекс', 'политики доступа', 'журнал действий'],
  },
];

const DEFAULT_SCENARIO_ID = 'today';

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .replaceAll('ё', 'е')
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getScenarioById(id) {
  const scenario = SCENARIOS.find((item) => item.id === id);
  if (!scenario) {
    throw new Error(`Unknown scenario id: ${id}`);
  }
  return scenario;
}

function matchScenario(input) {
  const normalizedInput = normalizeText(input);
  const inputTokens = new Set(normalizedInput.split(' ').filter(Boolean));
  const ranked = SCENARIOS.map((scenario) => {
    const score = scenario.keywords.reduce((total, keyword) => {
      const normalizedKeyword = normalizeText(keyword);
      const matched = normalizedKeyword.length <= 2
        ? inputTokens.has(normalizedKeyword)
        : normalizedInput.includes(normalizedKeyword);
      return matched ? total + 1 : total;
    }, 0);
    return { scenario, score };
  }).sort((a, b) => b.score - a.score);

  return ranked[0]?.score > 0 ? ranked[0].scenario : getScenarioById(DEFAULT_SCENARIO_ID);
}

function buildAssistantReply(scenario) {
  return {
    role: 'assistant',
    scenarioId: scenario.id,
    text: scenario.answer,
    cards: scenario.cards,
    memory: scenario.memory,
    timestamp: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
  };
}

function getDemoSummary() {
  return {
    familyName: 'Сберовы',
    profiles: FAMILY_PROFILES.length,
    connectedServices: SERVICES.length,
    localMemory: 'local-first',
  };
}

function makeElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderFamily() {
  const container = document.querySelector('[data-family]');
  container.replaceChildren(
    ...FAMILY_PROFILES.map((person) => {
      const item = makeElement('article', 'profile');
      item.innerHTML = `
        <div class="profile__avatar" aria-hidden="true">${person.name.slice(0, 1)}</div>
        <div>
          <h3>${person.name}</h3>
          <p>${person.role}</p>
          <span>${person.detail}</span>
        </div>
        <strong>${person.signal}</strong>
      `;
      return item;
    }),
  );
}

function renderServices() {
  const container = document.querySelector('[data-services]');
  container.replaceChildren(
    ...SERVICES.map((service) => makeElement('span', 'service-pill', service)),
  );
}

function renderScenarioButtons() {
  const container = document.querySelector('[data-scenarios]');
  container.replaceChildren(
    ...SCENARIOS.map((scenario) => {
      const button = makeElement('button', 'scenario-button');
      button.type = 'button';
      button.dataset.scenarioId = scenario.id;
      button.innerHTML = `<span></span>${scenario.title}`;
      button.addEventListener('click', () => runScenario(scenario));
      return button;
    }),
  );
}

function addMessage(role, text) {
  const log = document.querySelector('[data-chat-log]');
  const item = makeElement('article', `message message--${role}`);
  const label = role === 'assistant' ? 'Аура' : 'Вы';
  item.innerHTML = `<b>${label}</b><p>${text}</p>`;
  log.append(item);
  log.scrollTop = log.scrollHeight;
}

function renderCards(reply) {
  const cards = document.querySelector('[data-cards]');
  cards.replaceChildren(
    ...reply.cards.map((card) => {
      const item = makeElement('article', `signal-card signal-card--${card.tone}`);
      item.innerHTML = `
        <span>${card.label}</span>
        <strong>${card.value}</strong>
        <p>${card.detail}</p>
      `;
      return item;
    }),
  );
}

function renderMemory(reply) {
  const memory = document.querySelector('[data-memory]');
  memory.replaceChildren(
    ...reply.memory.map((item) => makeElement('span', 'memory-chip', item)),
  );
}

function renderHero(scenario) {
  document.querySelector('[data-hero-lead]').textContent = scenario.lead;
  document.querySelector('[data-hero-title]').textContent = scenario.title;
  document.querySelector('[data-hero-copy]').textContent = scenario.answer;
  document.querySelector('[data-cta]').textContent = scenario.cta;
}

function setActiveScenario(id) {
  document.querySelectorAll('[data-scenario-id]').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.scenarioId === id);
  });
}

function runScenario(scenario) {
  addMessage('user', scenario.question);
  const reply = buildAssistantReply(scenario);
  addMessage('assistant', reply.text);
  renderHero(scenario);
  renderCards(reply);
  renderMemory(reply);
  setActiveScenario(scenario.id);
}

function runPitchMode() {
  const sequence = ['today', 'health', 'groceries', 'finance'];
  sequence.forEach((id, index) => {
    window.setTimeout(() => runScenario(getScenarioById(id)), index * 1350);
  });
}

function initApp() {
  const summary = getDemoSummary();
  document.querySelector('[data-summary-family]').textContent = summary.familyName;
  document.querySelector('[data-summary-profiles]').textContent = `${summary.profiles} профиля`;
  document.querySelector('[data-summary-services]').textContent = `${summary.connectedServices} сервисов`;
  document.querySelector('[data-summary-memory]').textContent = summary.localMemory;

  renderFamily();
  renderServices();
  renderScenarioButtons();

  const initialScenario = getScenarioById(DEFAULT_SCENARIO_ID);
  const initialReply = buildAssistantReply(initialScenario);
  renderHero(initialScenario);
  renderCards(initialReply);
  renderMemory(initialReply);
  setActiveScenario(initialScenario.id);
  addMessage('assistant', 'Я готова показать пилот Сбер-ауры. Нажмите сценарий или задайте вопрос из питча.');

  document.querySelector('[data-chat-form]').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = document.querySelector('[data-chat-input]');
    const value = input.value.trim();
    if (!value) return;
    const scenario = matchScenario(value);
    addMessage('user', value);
    const reply = buildAssistantReply(scenario);
    addMessage('assistant', reply.text);
    renderHero(scenario);
    renderCards(reply);
    renderMemory(reply);
    setActiveScenario(scenario.id);
    input.value = '';
  });

  document.querySelector('[data-pitch-mode]').addEventListener('click', runPitchMode);
  document.querySelector('[data-reset]').addEventListener('click', () => {
    window.location.reload();
  });
}

globalThis.SberAuraDemo = {
  SCENARIOS,
  normalizeText,
  getScenarioById,
  matchScenario,
  buildAssistantReply,
  getDemoSummary,
  initApp,
};

if (typeof document !== 'undefined') {
  initApp();
}
