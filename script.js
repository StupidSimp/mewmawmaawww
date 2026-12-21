"use strict";

/* =====================================================================
   Прототип интерфейса ИС «Анкеты читателей»
   Данные тестовые, они совпадают с тестовыми данными базы данных
   ===================================================================== */

/* ---------- Иконки (пути SVG) ---------- */
const ICONS = {
    sun: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM2 13h2a1 1 0 0 0 0-2H2a1 1 0 0 0 0 2zm18 0h2a1 1 0 0 0 0-2h-2a1 1 0 0 0 0 2zM11 2v2a1 1 0 0 0 2 0V2a1 1 0 0 0-2 0zm0 18v2a1 1 0 0 0 2 0v-2a1 1 0 0 0-2 0zM5.99 4.58a1 1 0 0 0-1.41 1.41l1.06 1.06a1 1 0 0 0 1.41-1.41L5.99 4.58zm12.37 12.37a1 1 0 0 0-1.41 1.41l1.06 1.06a1 1 0 0 0 1.41-1.41l-1.06-1.06zm1.06-10.96a1 1 0 0 0-1.41-1.41l-1.06 1.06a1 1 0 0 0 1.41 1.41l1.06-1.06zM7.05 18.36a1 1 0 0 0-1.41-1.41l-1.06 1.06a1 1 0 0 0 1.41 1.41l1.06-1.06z",
    moon: "M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z",
    search: "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
    list: "M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z",
    hist: "M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.95 8.95 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z",
    res: "M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z",
    prof: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",
    users: "M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5C15 14.17 10.33 13 8 13zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z",
    bak: "M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A6 6 0 0 0 0 14c0 3.31 2.69 6 6 6h13a5 5 0 0 0 5-5c0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z",
    add: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",
};

/* ---------- Справочники ---------- */
const STATUS_LABELS = { draft: "Черновик", active: "Активна", closed: "Закрыта" };
const TYPE_LABELS = {
    single: "Один вариант",
    multiple: "Несколько вариантов",
    text: "Текст",
    scale: "Шкала 1–5",
};
const ROLE_LABELS = { reader: "Читатель", librarian: "Библиотекарь", admin: "Администратор" };
const ROLE_TABS = [
    ["guest", "Гость"],
    ["reader", "Читатель"],
    ["librarian", "Библиотекарь"],
    ["admin", "Админ"],
];
const CURRENT_USER_NAME = {
    reader: "Иванов Пётр Алексеевич",
    librarian: "Соколова Ирина Петровна",
    admin: "Орлова Марина Викторовна",
};

/* Разделы бокового меню по ролям */
const LIST_ITEM = { screen: "list", label: "Анкеты", icon: "list" };
const RESULTS_ITEM = { screen: "results", label: "Результаты", icon: "res" };
const PROFILE_ITEM = { screen: "profile", label: "Профиль", icon: "prof" };
const MENU = {
    reader: [LIST_ITEM, { screen: "history", label: "Мои заполнения", icon: "hist" }, PROFILE_ITEM],
    librarian: [LIST_ITEM, RESULTS_ITEM, PROFILE_ITEM],
    admin: [
        LIST_ITEM,
        RESULTS_ITEM,
        { screen: "users", label: "Пользователи", icon: "users" },
        { screen: "backups", label: "Резервные копии", icon: "bak" },
        PROFILE_ITEM,
    ],
};

/* ---------- Тестовые данные ---------- */
const surveys = [
    {
        id: 1,
        title: "Удовлетворённость работой библиотеки",
        description: "Опрос о качестве обслуживания, режиме работы и услугах библиотеки",
        status: "active",
        createdAt: "10.11.2026",
        endDate: "31.12.2026",
        responsesCount: 6,
        questions: [
            {
                text: "Как часто вы посещаете библиотеку?",
                type: "single",
                required: true,
                options: ["Несколько раз в неделю", "Раз в неделю", "Раз в месяц", "Реже"],
                stats: [
                    ["Раз в неделю", 3],
                    ["Несколько раз в неделю", 1],
                    ["Раз в месяц", 1],
                    ["Реже", 1],
                ],
            },
            {
                text: "Оцените удобство режима работы библиотеки",
                type: "scale",
                required: true,
                average: 3.83,
            },
            {
                text: "Что привлекает вас в библиотеке?",
                type: "multiple",
                required: true,
                options: [
                    "Книжный фонд",
                    "Читальный зал",
                    "Мероприятия",
                    "Доступ в Интернет",
                    "Консультации библиотекаря",
                ],
                stats: [
                    ["Книжный фонд", 4],
                    ["Читальный зал", 2],
                    ["Мероприятия", 2],
                    ["Консультации библиотекаря", 2],
                    ["Доступ в Интернет", 1],
                ],
            },
            {
                text: "Оцените работу библиотекарей",
                type: "scale",
                required: true,
                average: 4.33,
            },
            {
                text: "Ваши пожелания по улучшению работы библиотеки",
                type: "text",
                required: false,
            },
        ],
    },
    {
        id: 2,
        title: "Читательские предпочтения: жанры и форматы",
        description: "Изучение интересов читателей для комплектования книжного фонда",
        status: "closed",
        createdAt: "01.09.2026",
        endDate: "15.10.2026",
        responsesCount: 5,
        questions: [
            {
                text: "Какие жанры вы предпочитаете?",
                type: "multiple",
                required: true,
                options: [
                    "Классическая литература",
                    "Фантастика",
                    "Детективы",
                    "Историческая проза",
                    "Научно-популярная",
                    "Поэзия",
                ],
                stats: [
                    ["Детективы", 2],
                    ["Историческая проза", 2],
                    ["Классическая литература", 2],
                    ["Фантастика", 2],
                    ["Научно-популярная", 1],
                    ["Поэзия", 1],
                ],
            },
            {
                text: "В каком формате вы чаще читаете?",
                type: "single",
                required: true,
                options: ["Бумажная книга", "Электронная книга", "Аудиокнига"],
                stats: [
                    ["Бумажная книга", 3],
                    ["Электронная книга", 1],
                    ["Аудиокнига", 1],
                ],
            },
        ],
    },
    {
        id: 3,
        title: "Оценка культурно-просветительских мероприятий",
        description: "Выяснение, какие мероприятия интересны читателям",
        status: "draft",
        createdAt: "10.12.2026",
        endDate: "—",
        responsesCount: 0,
        questions: [
            {
                text: "Какие мероприятия вам интересны?",
                type: "multiple",
                required: true,
                options: ["Встречи с писателями", "Литературные вечера", "Мастер-классы", "Книжные клубы"],
            },
            { text: "Оцените организацию мероприятий", type: "scale", required: false },
        ],
    },
];

const users = [
    { name: "Орлова Марина Викторовна", role: "admin", blocked: false },
    { name: "Соколова Ирина Петровна", role: "librarian", blocked: false },
    { name: "Иванов Пётр Алексеевич", role: "reader", blocked: false },
    { name: "Петрова Анна Михайловна", role: "reader", blocked: false },
    { name: "Новикова Татьяна Андреевна", role: "reader", blocked: true },
];

const fillHistory = [{ surveyId: 2, date: "05.09.2026" }];
const backups = [
    "library_survey_2026-12-16.sql",
    "library_survey_2026-12-15.sql",
    "library_survey_2026-12-14.sql",
];

/* ---------- Состояние интерфейса ---------- */
const state = {
    role: "guest",
    screen: "auth",
    surveyId: 0,
    query: "",
    filter: "all",
    authTab: "login",
    draftQuestions: null, // копия вопросов в редакторе анкеты
};

/* ---------- Вспомогательные функции ---------- */
const $ = (selector) => document.querySelector(selector);

const escapeHtml = (value) =>
    String(value).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);

const icon = (name) => `<svg viewBox="0 0 24 24"><path d="${ICONS[name]}"/></svg>`;

const findSurvey = (id) => surveys.find((survey) => survey.id == id);

const isDone = (surveyId) => fillHistory.some((item) => item.surveyId === surveyId);

const today = () => new Date().toLocaleDateString("ru-RU");

const formatNumber = (value) => String(value).replace(".", ",");

const showToast = (text) => {
    document.querySelectorAll(".sn").forEach((toast) => toast.remove());
    const toast = document.createElement("div");
    toast.className = "sn";
    toast.textContent = text;
    document.body.append(toast);
    setTimeout(() => toast.remove(), 2600);
};

/* ---------- Тема оформления ---------- */
const isDark = () => {
    const chosen = document.documentElement.dataset.theme;
    if (chosen) return chosen === "dark";
    return matchMedia("(prefers-color-scheme: dark)").matches;
};

const themeIcon = () => icon(isDark() ? "moon" : "sun");

/* Тема меняется без перерисовки страницы, поэтому цвета плавно переходят (см. transition в CSS) */
const toggleTheme = () => {
    const theme = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    $("[data-action=theme]").innerHTML = themeIcon();
    try {
        localStorage.setItem("theme", theme);
    } catch (error) {}
};

/* ---------- Навигация ---------- */
const goTo = (screen, surveyId = 0) => {
    if (screen !== "editor") state.draftQuestions = null;
    state.screen = screen;
    state.surveyId = surveyId;
    draw();
    scrollTo(0, 0);
};

const setRole = (role) => {
    state.role = role;
    state.query = "";
    state.filter = "all";
    goTo(role === "guest" ? "auth" : "list");
};

/* ---------- Блоки интерфейса ---------- */
const renderHeader = () => {
    const guest = state.role === "guest";
    const roleButtons = ROLE_TABS.map(
        ([role, label]) =>
            `<button data-action="role" data-value="${role}" class="${state.role === role ? "on" : ""}">${label}</button>`,
    ).join("");

    return `
        <header>
            <span class="logo">Библиотека · <b>Анкеты</b></span>
            <div class="sb">
                ${icon("search")}
                <input id="search" placeholder="Поиск анкет по названию" value="${escapeHtml(state.query)}" ${guest ? "disabled" : ""}>
            </div>
            <div class="roles">${roleButtons}</div>
            <button class="ib" data-action="theme" title="Сменить тему" aria-label="Сменить тему">${themeIcon()}</button>
            ${guest ? "" : `<div class="av">${CURRENT_USER_NAME[state.role][0]}</div>`}
        </header>`;
};

const isMenuItemActive = (item) =>
    state.screen === item.screen || (item.screen === "list" && ["take", "editor"].includes(state.screen));

const renderNav = () => {
    const links = MENU[state.role]
        .map(
            (item) =>
                `<a data-action="go" data-value="${item.screen}" class="${isMenuItemActive(item) ? "on" : ""}">${icon(item.icon)}${item.label}</a>`,
        )
        .join("");
    return `<nav>${links}</nav>`;
};

const renderSurveyCard = (survey) => {
    const done = isDone(survey.id);
    const button = done
        ? `<button class="bt" disabled>Уже пройдена</button>`
        : `<button class="btn" data-action="take" data-value="${survey.id}">Пройти анкету</button>`;

    return `
        <div class="card sv">
            <div><span class="ch ${survey.status}">${STATUS_LABELS[survey.status]}</span></div>
            <h3>${escapeHtml(survey.title)}</h3>
            <p>${escapeHtml(survey.description)}</p>
            <div class="hint">Вопросов: ${survey.questions.length} · до ${survey.endDate}</div>
            ${state.role === "reader" ? button : ""}
        </div>`;
};

/* Поля ответа для одного вопроса анкеты */
const renderAnswerFields = (question, index) => {
    const name = `q${index}`;
    const choices = (inputType) =>
        question.options
            .map(
                (option) =>
                    `<label class="op"><input type="${inputType}" name="${name}"> ${escapeHtml(option)}</label>`,
            )
            .join("");

    if (question.type === "single") return choices("radio");
    if (question.type === "multiple") return choices("checkbox");
    if (question.type === "text") {
        return `<textarea class="in" rows="3" name="${name}" placeholder="Ваш ответ"></textarea>`;
    }
    const marks = [1, 2, 3, 4, 5]
        .map((n) => `<label><input type="radio" name="${name}"><span>${n}</span></label>`)
        .join("");
    return `<div class="sc">${marks}</div>
            <div class="hint">1 — совсем не устраивает, 5 — полностью устраивает</div>`;
};

const renderQuestionCard = (question, index) => `
    <div class="card q" data-required="${question.required}">
        <h4>${index + 1}. ${escapeHtml(question.text)} ${question.required ? '<span class="req">*</span>' : ""}</h4>
        ${renderAnswerFields(question, index)}
        <div class="er">Ответьте на этот вопрос</div>
    </div>`;

const renderEditorQuestion = (question, index, locked) => {
    const disabled = locked ? "disabled" : "";
    const typeOptions = Object.entries(TYPE_LABELS)
        .map(([key, label]) => `<option ${key === question.type ? "selected" : ""}>${label}</option>`)
        .join("");

    return `
        <div class="card q">
            <div class="row">
                <div class="grow">
                    <label>Вопрос ${index + 1}</label>
                    <input class="in" value="${escapeHtml(question.text)}" ${disabled}>
                </div>
                <div>
                    <label>Тип</label>
                    <select class="in" ${disabled}>${typeOptions}</select>
                </div>
            </div>
            <label class="check"><input type="checkbox" ${question.required ? "checked" : ""} ${disabled}> Обязательный вопрос</label>
        </div>`;
};

/* Результаты по одному вопросу: полосы распределения или средняя оценка */
const renderResultBlock = (question, survey) => {
    const content = question.average
        ? `<div class="avg">Средняя оценка <b>${formatNumber(question.average)}</b> из 5</div>
           <span class="tr gap"><i style="width:${(question.average / 5) * 100}%"></i></span>`
        : question.stats
              .map(
                  ([label, count]) => `
                <div class="bar">
                    <span>${escapeHtml(label)}</span>
                    <span class="tr"><i style="width:${(count / survey.responsesCount) * 100}%"></i></span>
                    <span>${count}</span>
                </div>`,
              )
              .join("");
    return `<div class="rq"><h4>${escapeHtml(question.text)}</h4>${content}</div>`;
};

/* ---------- Экраны ---------- */
const screens = {
    auth: () => {
        const registering = state.authTab === "register";
        const tab = (name, label) =>
            `<a data-action="authTab" data-value="${name}" class="${state.authTab === name ? "on" : ""}">${label}</a>`;
        const registrationFields = registering
            ? `<label>ФИО</label><input class="in">
               <label>Электронная почта</label><input class="in" type="email">
               <label>Номер читательского билета</label><input class="in">`
            : "";
        const agreement = registering
            ? `<label class="check"><input type="checkbox"> Согласен на обработку персональных данных</label>`
            : "";

        return `
            <div class="card au">
                <h1>${registering ? "Регистрация читателя" : "Вход в систему"}</h1>
                <p class="sub">Анкеты читателей библиотеки</p>
                <div class="tabs">${tab("login", "Вход")}${tab("register", "Регистрация")}</div>
                <form onsubmit="return false">
                    ${registrationFields}
                    <label>Логин</label><input class="in">
                    <label>Пароль</label><input class="in" type="password">
                    ${agreement}
                    <p><button class="btn wide" data-action="login">${registering ? "Зарегистрироваться" : "Войти"}</button></p>
                </form>
                <p class="sub">Демо: выберите роль в верхней панели</p>
            </div>`;
    },

    list: () => {
        const query = state.query.toLowerCase();
        let visible = surveys.filter((survey) => survey.title.toLowerCase().includes(query));

        if (state.role === "reader") {
            visible = visible.filter((survey) => survey.status === "active");
            const cards = visible.length
                ? `<div class="grid">${visible.map(renderSurveyCard).join("")}</div>`
                : `<div class="em">Активных анкет не найдено</div>`;
            return `<h1>Доступные анкеты</h1>
                    <p class="sub">Выберите анкету и поделитесь мнением о работе библиотеки</p>${cards}`;
        }

        if (state.filter !== "all") visible = visible.filter((survey) => survey.status === state.filter);
        const filters = [
            ["all", "Все"],
            ["draft", "Черновики"],
            ["active", "Активные"],
            ["closed", "Закрытые"],
        ]
            .map(
                ([key, label]) =>
                    `<button data-action="filter" data-value="${key}" class="${state.filter === key ? "on" : ""}">${label}</button>`,
            )
            .join("");
        const rows = visible
            .map(
                (survey) => `
                <tr>
                    <td>${escapeHtml(survey.title)}</td>
                    <td><span class="ch ${survey.status}">${STATUS_LABELS[survey.status]}</span></td>
                    <td>${survey.createdAt}</td>
                    <td>${survey.endDate}</td>
                    <td>${survey.responsesCount}</td>
                    <td class="nowrap">
                        <button class="bt" data-action="results" data-value="${survey.id}">Результаты</button>
                        <button class="bt" data-action="edit" data-value="${survey.id}">Изменить</button>
                    </td>
                </tr>`,
            )
            .join("");

        return `<h1>Управление анкетами</h1>
                <p class="sub">Создавайте опросы, публикуйте их и следите за результатами</p>
                <div class="fl">${filters}</div>
                <div class="tw"><table>
                    <tr><th>Название</th><th>Статус</th><th>Создана</th><th>Срок</th><th>Ответов</th><th></th></tr>
                    ${rows || `<tr><td colspan="6" class="em">Ничего не найдено</td></tr>`}
                </table></div>
                <button class="fab" data-action="edit" data-value="0">${icon("add")}Создать анкету</button>`;
    },

    take: () => {
        const survey = findSurvey(state.surveyId);
        const questions = survey.questions.map(renderQuestionCard).join("");
        return `<h1>${escapeHtml(survey.title)}</h1>
                <p class="sub">${escapeHtml(survey.description)} · <span class="req">*</span> обязательный вопрос</p>
                <form id="takeForm" onsubmit="return false">
                    ${questions}
                    <button class="btn" data-action="send">Отправить</button>
                    <button class="bt" type="button" data-action="go" data-value="list">Отмена</button>
                </form>`;
    },

    history: () => {
        const rows = fillHistory
            .map(
                (item) =>
                    `<tr><td>${escapeHtml(findSurvey(item.surveyId).title)}</td><td>${item.date}</td></tr>`,
            )
            .join("");
        return `<h1>Мои заполнения</h1>
                <p class="sub">История пройденных анкет</p>
                <div class="tw"><table><tr><th>Анкета</th><th>Дата заполнения</th></tr>${rows}</table></div>`;
    },

    editor: () => {
        const isNew = !state.surveyId;
        const survey = isNew ? { title: "", description: "", responsesCount: 0 } : findSurvey(state.surveyId);
        const locked = survey.responsesCount > 0;
        const note = locked
            ? `<div class="lk">Анкета уже заполнена читателями (${survey.responsesCount}) — состав вопросов изменить нельзя, доступны название, описание и срок.</div>`
            : "";
        const questions = state.draftQuestions
            .map((question, index) => renderEditorQuestion(question, index, locked))
            .join("");

        return `<h1>${isNew ? "Новая анкета" : "Редактирование анкеты"}</h1>
                <p class="sub">Заполните сведения об анкете и добавьте вопросы</p>
                ${note}
                <div class="card">
                    <label>Название</label><input class="in" value="${escapeHtml(survey.title)}">
                    <label>Описание</label><textarea class="in" rows="2">${escapeHtml(survey.description)}</textarea>
                    <label>Срок окончания</label><input class="in short" type="date">
                </div>
                <h3 class="subhead">Вопросы</h3>
                ${questions}
                ${locked ? "" : `<button class="bt" data-action="addQuestion">+ Добавить вопрос</button>`}
                <p>
                    <button class="btn" data-action="save">Сохранить</button>
                    <button class="bt" data-action="save" data-value="publish">Опубликовать</button>
                    <button class="bt" data-action="go" data-value="list">Отмена</button>
                </p>`;
    },

    results: () => {
        const survey = findSurvey(state.surveyId) || surveys[0];
        const options = surveys
            .map(
                (item) =>
                    `<option value="${item.id}" ${item.id === survey.id ? "selected" : ""}>${escapeHtml(item.title)}</option>`,
            )
            .join("");
        const stateText = { active: "опрос идёт", closed: "опрос завершён", draft: "черновик" }[
            survey.status
        ];
        const blocks = survey.questions
            .filter((question) => question.stats || question.average)
            .map((question) => renderResultBlock(question, survey))
            .join("");
        const body = survey.responsesCount
            ? `<div class="cols">${blocks}</div>`
            : `<div class="em">По этой анкете ещё нет заполнений</div>`;

        return `<h1>Результаты</h1>
                <p class="sub">Сводка ответов читателей по выбранной анкете</p>
                <div class="rbar">
                    <select class="in" data-action="pickSurvey">${options}</select>
                    <span class="meta">Заполнений: <b>${survey.responsesCount}</b> · вопросов: <b>${survey.questions.length}</b> · ${stateText}</span>
                    <button class="bt" data-action="exportResults">Экспорт в CSV</button>
                    <button class="bt" data-action="exportResults">Экспорт в XLSX</button>
                </div>${body}`;
    },

    users: () => {
        const rows = users
            .map((user, index) => {
                const roleOptions = Object.entries(ROLE_LABELS)
                    .map(
                        ([key, label]) =>
                            `<option value="${key}" ${key === user.role ? "selected" : ""}>${label}</option>`,
                    )
                    .join("");
                return `
                <tr>
                    <td>${user.name}</td>
                    <td><select class="in" data-action="changeRole" data-value="${index}">${roleOptions}</select></td>
                    <td><button class="sw ${user.blocked ? "on" : ""}" data-action="toggleBlock" data-value="${index}"></button></td>
                </tr>`;
            })
            .join("");
        return `<h1>Пользователи</h1>
                <p class="sub">Учётные записи, роли и блокировка</p>
                <div class="tw"><table><tr><th>ФИО</th><th>Роль</th><th>Заблокирован</th></tr>${rows}</table></div>`;
    },

    backups: () => {
        const rows = backups
            .map(
                (file) =>
                    `<tr><td>${file}</td><td><button class="bt" data-action="restoreBackup">Восстановить</button></td></tr>`,
            )
            .join("");
        return `<h1>Резервные копии</h1>
                <p class="sub">Копирование выполняется автоматически каждую ночь</p>
                <p><button class="btn" data-action="createBackup">Создать копию сейчас</button></p>
                <div class="tw"><table><tr><th>Файл</th><th></th></tr>${rows}</table></div>`;
    },

    profile: () => `
        <h1>Профиль</h1>
        <p class="sub">${ROLE_LABELS[state.role]}</p>
        <div class="card form">
            <label>ФИО</label><input class="in" value="${CURRENT_USER_NAME[state.role]}">
            <label>Электронная почта</label><input class="in" value="user@example.com">
            <label>Новый пароль</label><input class="in" type="password">
            <p><button class="btn" data-action="saveProfile">Сохранить</button></p>
        </div>`,
};

/* ---------- Отрисовка ---------- */
const onSearchInput = (event) => {
    state.query = event.target.value;
    state.screen = "list";
    const caret = event.target.selectionStart;
    draw();
    const input = $("#search");
    input.focus();
    input.setSelectionRange(caret, caret);
};

const draw = () => {
    const guest = state.role === "guest";
    $("#app").innerHTML = `
        ${renderHeader()}
        <div class="lay ${guest ? "lay-guest" : ""}">
            ${guest ? "" : renderNav()}
            <main>${screens[state.screen]()}</main>
        </div>`;
    $("#search").oninput = onSearchInput;
};

/* ---------- Прохождение анкеты ---------- */
const hasAnswer = (card) =>
    [...card.querySelectorAll("input, textarea")].some((field) =>
        field.type === "textarea" ? field.value.trim() : field.checked,
    );

const sendSurvey = () => {
    let valid = true;
    document.querySelectorAll("#takeForm .q").forEach((card) => {
        const missing = card.dataset.required === "true" && !hasAnswer(card);
        card.classList.toggle("err", missing);
        if (missing) valid = false;
    });

    if (!valid) {
        showToast("Заполните обязательные вопросы");
        return;
    }
    fillHistory.unshift({ surveyId: state.surveyId, date: today() });
    goTo("history");
    showToast("Спасибо! Ответы сохранены");
};

/* ---------- Редактор анкеты ---------- */
const openEditor = (surveyId) => {
    const survey = findSurvey(surveyId);
    state.draftQuestions = survey ? survey.questions.map((question) => ({ ...question })) : [];
    goTo("editor", surveyId);
};

const addQuestion = () => {
    state.draftQuestions.push({ text: "", type: "single", required: true });
    draw();
};

const saveSurvey = (element, mode) => {
    goTo("list");
    showToast(mode === "publish" ? "Анкета опубликована" : "Анкета сохранена");
};

/* ---------- Действия (кнопки и поля с атрибутом data-action) ---------- */
const actions = {
    theme: toggleTheme,
    role: (element, role) => setRole(role),
    go: (element, screen) => goTo(screen),
    authTab: (element, tab) => {
        state.authTab = tab;
        draw();
    },
    filter: (element, filter) => {
        state.filter = filter;
        draw();
    },
    login: () => {
        setRole("reader");
        showToast("Вы вошли как читатель");
    },
    take: (element, surveyId) => goTo("take", +surveyId),
    send: sendSurvey,
    results: (element, surveyId) => goTo("results", +surveyId),
    pickSurvey: (select) => {
        state.surveyId = +select.value;
        draw();
    },
    edit: (element, surveyId) => openEditor(+surveyId),
    addQuestion,
    save: saveSurvey,
    exportResults: () => showToast("Файл с результатами сформирован"),
    changeRole: (select, index) => {
        users[index].role = select.value;
        showToast("Роль изменена");
    },
    toggleBlock: (element, index) => {
        users[index].blocked = !users[index].blocked;
        draw();
        showToast(users[index].blocked ? "Пользователь заблокирован" : "Пользователь разблокирован");
    },
    createBackup: () => {
        backups.unshift(`library_survey_${new Date().toISOString().slice(0, 10)}.sql`);
        draw();
        showToast("Резервная копия создана");
    },
    restoreBackup: () => showToast("Выбрана копия для восстановления: потребуется подтверждение"),
    saveProfile: () => showToast("Профиль сохранён"),
};

/* ---------- События ---------- */
document.addEventListener("click", (event) => {
    const element = event.target.closest("[data-action]");
    if (!element || ["SELECT", "OPTION"].includes(element.tagName)) return;
    actions[element.dataset.action]?.(element, element.dataset.value);
});

document.addEventListener("change", (event) => {
    const select = event.target.closest("select[data-action]");
    if (select) actions[select.dataset.action](select, select.dataset.value);
});

/* ---------- Запуск ---------- */
try {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) document.documentElement.dataset.theme = savedTheme;
} catch (error) {}

draw();
