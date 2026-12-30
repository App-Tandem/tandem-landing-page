/* The working phone on the home page.
   A small copy of the Tandem app (2.4.5) with a made-up couple, Mia and Alex.
   Nothing is saved or sent: a reload or the reset button brings the start back. */
(function () {
  "use strict";

  var root = document.getElementById("demo");
  var screen = document.getElementById("demoScreen");
  if (!root || !screen) return;

  var lang = root.getAttribute("data-lang") || "en";
  var hr = lang === "hr";
  var texts = window.TANDEM_DEMO_TEXT || {}; // js/demo-text/<lang>.js, not needed for English and Croatian
  var locale = root.getAttribute("data-locale") || (hr ? "hr-HR" : "en-US");
  var currency = root.getAttribute("data-currency") || (hr ? "EUR" : "USD");
  var money = new Intl.NumberFormat(locale, { style: "currency", currency: currency });
  var moneyShort = new Intl.NumberFormat(locale, { style: "currency", currency: currency, maximumFractionDigits: 0 });
  var symbol = money.formatToParts(0).filter(function (p) { return p.type === "currency"; })[0].value;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function l(en, croatian) { return hr ? croatian : texts[en] || en; }

  // Short weekday names from Monday, in the page language
  function weekdays() {
    var f = new Intl.DateTimeFormat(locale, { weekday: "narrow" });
    return [1, 2, 3, 4, 5, 6, 7].map(function (d) { return f.format(new Date(2024, 0, d)); });
  }

  var NAME = { mia: l("Mia", "Mia"), alex: l("Alex", "Alex") };

  var T = {
    greeting: [l("Good morning", "Dobro jutro"), l("Good afternoon", "Dobar dan"), l("Good evening", "Dobra večer")],
    subtitle: l("Your day with Alex, at a glance.", "Vaš dan s Alexom, na jednom mjestu."),
    syncTitle: l("Take two minutes for each other", "Odvojite dvije minute jedno za drugo"),
    syncBody: l("A quick weekly check-in keeps small things from becoming missed things.", "Kratka tjedna provjera pomaže da male stvari ne ostanu neizrečene."),
    syncAction: l("Start Weekly Sync", "Pokreni Weekly Sync"),
    nextUp: l("Next up: ", "Slijedi: "),
    nextBody: l("You have something planned today. Open the calendar for the full picture.", "Danas imate nešto u planu. Otvorite kalendar za cijelu sliku."),
    nextAction: l("View today", "Pogledaj danas"),
    forUs: l("For us", "Za nas"),
    syncCard: l("Share how you're doing and one focus for the week.", "Podijelite kako ste i jedan zajednički fokus za ovaj tjedan."),
    syncFocus: l("Your shared focus: ", "Vaš zajednički fokus: "),
    today: l("Today", "Danas"),
    calendar: l("Calendar", "Kalendar"),
    toYou: l("Assigned to you", "Dodijeljeno vama"),
    toAlex: l("Assigned to Alex", "Dodijeljeno: Alex"),
    clearDay: l("A clear day", "Slobodan dan"),
    clearDayBody: l("No upcoming events or open priorities. Enjoy the breathing room.", "Nema nadolazećih događaja ni otvorenih prioriteta. Uživajte u predahu."),
    overview: l("Overview", "Pregled"),
    openTasks: l("open tasks", "otvorenih zadataka"),
    spent: l("spent this month", "potrošeno ovaj mjesec"),
    lately: l("Together lately", "Nedavno zajedno"),
    heart: l("Send a heart", "Pošalji srce"),
    settings: l("Settings", "Postavke"),
    todos: l("Shared Todos", "Zajednički zadaci"),
    mine: l("Your personal todos", "Vaši osobni zadaci"),
    theirs: l("Your partner's todos", "Zadaci vašeg partnera"),
    list: l("Todo list", "Popis zadataka"),
    main: l("Main", "Glavni"),
    addMine: l("Add personal todo...", "Dodaj osobni zadatak..."),
    addTheirs: l("Add partner todo...", "Dodaj partnerov zadatak..."),
    add: l("Add", "Dodaj"),
    options: l("Todo options", "Opcije zadatka"),
    assignAlex: l("Assign to partner", "Dodijeli partneru"),
    nudge: l("Nudge partner", "Podsjeti partnera"),
    weekdays: weekdays(),
    switchView: l("Switch view", "Promijeni prikaz"),
    noEvents: l("No events for this day", "Nema događaja za ovaj dan"),
    couple: l("Couple", "Par"),
    newEvent: l("New Event", "Novi događaj"),
    title: l("Title", "Naziv"),
    planning: l("What are you planning?", "Što planirate?"),
    when: l("Start time", "Početak"),
    finance: l("Finances", "Financije"),
    owes: l("Alex owes you", "Alex duguje vama"),
    youOwe: l("You owe Alex", "Vi dugujete Alexu"),
    settled: l("All settled up", "Sve je podmireno"),
    settle: l("Settle up", "Podmiri"),
    addExpense: l("Add expense", "Dodaj trošak"),
    amount: l("Amount", "Iznos"),
    expenseTitle: l("Title (optional)", "Naziv (neobavezno)"),
    expenseHint: l("e.g. weekly shop", "npr. tjedna kupnja"),
    category: l("Category", "Kategorija"),
    split: l("Split with partner", "Podijeli s partnerom"),
    owesYouPart: l("Partner owes you ", "Partner vam duguje "),
    youOwePart: l("You owe partner ", "Vi dugujete partneru "),
    save: l("Save", "Spremi"),
    close: l("Close", "Zatvori"),
    cont: l("Continue", "Nastavi"),
    moodTitle: l("How did your relationship feel this week?", "Kakav vam se ovaj tjedan činio vaš odnos?"),
    moodBody: l("Your partner cannot see this until both of you submit.", "Partner ovo ne može vidjeti dok oboje ne predate."),
    goodTitle: l("What did your partner do that you appreciated?", "Što je vaš partner napravio, a vi to cijenite?"),
    goodBody: l("Specific, small moments often mean the most.", "Male, konkretne trenutke često najviše cijenimo."),
    goodHint: l("Something kind, thoughtful, or easy to overlook...", "Nešto ljubazno, pažljivo ili lako previdljivo..."),
    submit: l("Submit my check-in", "Predaj moje odgovore"),
    revealTitle: l("Your shared reveal", "Vaše zajedničko otkrivanje"),
    revealBody: l("Read to understand, not to solve everything at once.", "Čitajte da razumijete, ne da sve odmah riješite."),
    alexGood: l("You made coffee before my early shift. Twice.", "Skuhala si mi kavu prije rane smjene. Dvaput."),
    choose: l("Choose our one promise", "Odaberite naše obećanje"),
    promiseTitle: l("Turn understanding into action", "Pretvorite razumijevanje u djelo"),
    promiseBody: l("Choose something realistic enough to happen this week.", "Odaberite nešto dovoljno realno da se dogodi ovaj tjedan."),
    promises: [l("One phone-free dinner", "Jedna večera bez mobitela"), l("A walk on Sunday evening", "Šetnja u nedjelju navečer")],
    promiseFrom: [l("Your idea", "Vaša ideja"), l("Alex's idea", "Ideja: Alex")],
    seal: l("Make this our promise", "Neka ovo bude naše obećanje"),
    doneTitle: l("You showed up for each other", "Bili ste tu jedno za drugo"),
    donePromise: l("Your promise this week", "Vaše obećanje ovog tjedna"),
    done: l("Done", "Gotovo"),
    now: l("now", "sada"),
    tabs: [l("Home", "Početna"), l("Todos", "Zadaci"), l("Calendar", "Kalendar"), l("Finance", "Financije")],
    noteCompleted: l("Mia completed a todo", "Mia: zadatak obavljen"),
    noteForYou: l("Mia completed your todo", "Mia: tvoj zadatak je obavljen"),
    noteAdded: l("Mia added a todo", "Mia: novi zadatak"),
    noteAssigned: l("Mia assigned you a todo", "Mia: novi zadatak za tebe"),
    noteNudge: l("Mia reminded you about a todo", "Mia: podsjeća te na zadatak"),
    noteEvent: l("Mia added an event", "Mia: novi događaj"),
    noteExpense: l("Mia added an expense", "Mia: novi trošak"),
    notePromise: l("Your shared promise is ready", "Vaše zajedničko obećanje je spremno"),
    noteSettled: l("You and Mia are settled up", "Ti i Mia ste podmireni"),
    noteHeart: l("Mia sent you a heart", "Mia ti šalje srce"),
    peekNoteStart: [l("Alex added an event", "Alex: novi događaj"), l("Dinner with Lea & Marko", "Večera s Leom i Markom")],
    leftToday: l("still open", "još otvoreno"),
    doneTogether: l("done together", "gotovo zajedno")
  };

  var CATS = [
    ["groceries", l("Groceries", "Namirnice"), "#007AFF"],
    ["eating", l("Eating out", "Jelo vani"), "#FF9500"],
    ["bills", l("Bills", "Računi"), "#5856D6"],
    ["transport", l("Transport", "Prijevoz"), "#34C759"],
    ["fun", l("Entertainment", "Zabava"), "#00C7BE"],
    ["health", l("Health", "Zdravlje"), "#FF3B30"],
    ["coffee", l("Coffee", "Kava"), "#AF52DE"]
  ];
  function cat(id) { return CATS.filter(function (c) { return c[0] === id; })[0]; }

  var ICON = {
    home: '<path d="M3 10.6 12 3l9 7.6V20a1.5 1.5 0 0 1-1.5 1.5H15v-6.2H9v6.2H4.5A1.5 1.5 0 0 1 3 20z"/>',
    todos: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><path d="m8 12.3 2.8 2.8 5.6-6"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M8 2.8v4M16 2.8v4M3.5 10h17"/>',
    wallet: '<circle cx="12" cy="12" r="9"/><path d="M15.200 9.300c-.5-1.200-1.700-1.800-3.200-1.800-1.800 0-3.200.8-3.200 2.200 0 3.100 6.500 1.400 6.500 4.600 0 1.500-1.500 2.200-3.300 2.200-1.700 0-3-.7-3.500-2M12 5.900v12.200"/>',
    settings: '<circle cx="12" cy="12" r="3.1"/><path d="M12 2.8v2.6M12 18.6v2.6M21.2 12h-2.6M5.4 12H2.8M18.5 5.5l-1.8 1.8M7.3 16.7l-1.8 1.8M18.5 18.5l-1.8-1.8M7.3 7.3 5.5 5.5"/>',
    sparkles: '<path d="M11 4.5 12.8 10 18 12l-5.2 2L11 19.5 9.200 14 4 12l5.200-2z"/><path d="M18.500 3v4M20.500 5h-4"/>',
    heart: '<path d="M12 20.500S3.500 15.600 3.500 9.400A4.600 4.600 0 0 1 12 7a4.600 4.600 0 0 1 8.500 2.400c0 6.200-8.500 11.100-8.500 11.100z"/>',
    right: '<path d="m9 5.500 6.500 6.500L9 18.500"/>',
    down: '<path d="m5.500 9 6.500 6.500L18.500 9"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m5 12.500 4.600 4.600L19.300 7"/>',
    swap: '<path d="M7 4 3.500 7.500 7 11M3.500 7.500h16M17 13l3.500 3.500L17 20M20.500 16.500h-16"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
    people: '<circle cx="9" cy="8.500" r="3.500"/><path d="M2.500 20c0-3.600 2.900-5.800 6.500-5.800s6.500 2.200 6.500 5.800M16 5.200a3.500 3.500 0 0 1 0 6.600M18 14.600c2.200.8 3.500 2.700 3.500 5.400"/>',
    bell: '<path d="M6 9.500a6 6 0 0 1 12 0c0 6 2.300 7 2.300 7H3.700s2.300-1 2.300-7M10 20a2.200 2.200 0 0 0 4 0"/>',
    send: '<path d="M21 3 10.500 13.500M21 3l-6.500 18-4-7.500L3 9.500z"/>'
  };
  function icon(name, size) {
    return '<svg class="tpI" width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" aria-hidden="true">' + ICON[name] + "</svg>";
  }

  function esc(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Data ---------- */
  var now = new Date();
  function day(offset) { return new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset); }
  function key(d) { return d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate(); }

  var S, nextId;
  function start() {
    nextId = 100;
    S = {
      tab: "home",
      person: { todos: "mia", calendar: "mia", finance: "mia" },
      open: null,
      day: key(now),
      week: false,
      sheet: null,
      sync: { step: 0, mood: null, good: "", promise: 0, done: false },
      todos: [
        { id: 1, who: "mia", t: l("Pick up groceries", "Pokupiti namirnice") },
        { id: 2, who: "mia", t: l("Book a table for Friday", "Rezervirati stol za petak") },
        { id: 3, who: "mia", t: l("Water the plants", "Zaliti biljke"), done: true },
        { id: 4, who: "mia", t: l("Renew the car insurance", "Produžiti osiguranje auta") },
        { id: 5, who: "alex", t: l("Call the vet", "Nazvati veterinara") },
        { id: 6, who: "alex", t: l("Fix the balcony light", "Popraviti svjetlo na balkonu") },
        { id: 7, who: "alex", t: l("Take out the recycling", "Odnijeti reciklažu"), done: true }
      ],
      events: [
        { id: 11, d: key(now), a: "19:30", b: "22:00", t: l("Dinner with Lea & Marko", "Večera s Leom i Markom"), who: "couple", c: "blush" },
        { id: 12, d: key(now), a: "08:15", b: "09:00", t: l("Dentist", "Zubar"), who: "alex", c: "sky" },
        { id: 13, d: key(day(1)), a: "18:00", b: "19:00", t: l("Yoga", "Joga"), who: "mia", c: "mint" },
        { id: 14, d: key(day(3)), a: "11:00", b: "15:00", t: l("Lunch at Mum's", "Ručak kod mame"), who: "couple", c: "amber" },
        { id: 15, d: key(day(5)), a: "20:00", b: "22:30", t: l("Cinema night", "Kino"), who: "couple", c: "lavender" },
        { id: 16, d: key(day(9)), a: "09:00", b: "18:00", t: l("Weekend away", "Vikend izvan grada"), who: "couple", c: "teal" },
        { id: 17, d: key(day(-3)), a: "17:30", b: "18:30", t: l("Vet check-up", "Kontrola kod veterinara"), who: "alex", c: "coral" }
      ],
      expenses: [
        { id: 21, who: "mia", cat: "groceries", t: l("Weekly shop", "Tjedna kupnja"), v: 64.2, split: true, d: 0 },
        { id: 22, who: "mia", cat: "bills", t: l("Electricity", "Struja"), v: 58, split: true, d: -2 },
        { id: 23, who: "mia", cat: "eating", t: l("Pizza Friday", "Pizza petak"), v: 27.5, split: true, d: -4 },
        { id: 24, who: "mia", cat: "health", t: l("Pharmacy", "Ljekarna"), v: 14.9, split: false, d: -6 },
        { id: 25, who: "alex", cat: "transport", t: l("Petrol", "Gorivo"), v: 52, split: true, d: -1 },
        { id: 26, who: "alex", cat: "fun", t: l("Cinema tickets", "Karte za kino"), v: 23, split: true, d: -5 },
        { id: 27, who: "alex", cat: "groceries", t: l("Farmers' market", "Tržnica"), v: 18.4, split: true, d: -3 }
      ],
      feed: [
        { id: 31, who: "Alex", t: T.peekNoteStart[0], s: T.peekNoteStart[1], hearted: false },
        { id: 32, who: "Alex", t: l("Alex completed a todo", "Alex: zadatak obavljen"), s: l("Take out the recycling", "Odnijeti reciklažu"), hearted: true }
      ]
    };
  }

  function balance() {
    return S.expenses.reduce(function (sum, e) { return e.split && !e.paid ? sum + (e.who === "mia" ? e.v / 2 : -e.v / 2) : sum; }, 0);
  }
  function openTodos() { return S.todos.filter(function (t) { return !t.done; }); }

  /* ---------- Screens ---------- */
  function segmented(name) {
    return '<div class="tpSeg" role="group">' + ["mia", "alex"].map(function (p) {
      return '<button type="button" data-do="person" data-v="' + p + '" data-n="' + name + '" aria-pressed="' + (S.person[name] === p) + '"><i class="tpAv ' + p + '">' + NAME[p].charAt(0) + "</i>" + NAME[p] + "</button>";
    }).join("") + "</div>";
  }

  function home() {
    var h = now.getHours();
    var todayEvents = S.events.filter(function (e) { return e.d === key(now) && e.who !== "alex"; });
    var open = openTodos();
    var next = todayEvents[0];
    var hero = S.sync.done && next
      ? { i: "calendar", t: T.nextUp + esc(next.t), b: T.nextBody, a: T.nextAction, go: 'data-do="tab" data-v="calendar"' }
      : { i: "sparkles", t: T.syncTitle, b: T.syncBody, a: T.syncAction, go: 'data-do="sync"' };
    var spent = S.expenses.reduce(function (s, e) { return s + e.v; }, 0);
    var pills = [S.sync.done, true, S.sync.done];
    return '<header class="tpHead"><div><small>' + T.greeting[h < 12 ? 0 : h < 18 ? 1 : 2] + "</small><h2 class='tpName'>" + NAME.mia + "</h2><p>" + T.subtitle + '</p></div><span class="tpRound">' + icon("settings", 22) + "</span></header>" +
      '<button type="button" class="tpHero" ' + hero.go + '><span class="tpHeroI">' + icon(hero.i, 20) + "</span><strong>" + hero.t + "</strong><span>" + hero.b + '</span><em>' + hero.a + "</em></button>" +
      "<h4>" + T.forUs + "</h4>" +
      '<button type="button" class="tpCard tpSync" data-do="sync"><span class="tpRow0"><i class="tpBox v">' + icon("heart", 21) + "</i><span><b>Weekly Sync</b><small>" + (S.sync.done ? T.syncFocus + esc(T.promises[S.sync.promise]) : T.syncCard) + "</small></span>" + icon("right", 18) + '</span><span class="tpPills">' + pills.map(function (p) { return '<i class="' + (p ? "on" : "") + '"></i>'; }).join("") + "</span></button>" +
      '<h4>' + T.today + '<button type="button" data-do="tab" data-v="calendar">' + T.calendar + "</button></h4>" +
      '<div class="tpCard">' + (todayEvents.map(function (e) {
        return '<button type="button" class="tpRow" data-do="tab" data-v="calendar"><i class="tpBox ' + e.c + '">' + icon("calendar", 18) + "</i><span><b>" + esc(e.t) + "</b><small>" + e.a + "</small></span>" + icon("right", 17) + "</button>";
      }).join("") + open.slice(0, 3).map(function (t) {
        return '<button type="button" class="tpRow" data-do="tab" data-v="todos"><i class="tpBox">' + icon("todos", 18) + "</i><span><b>" + esc(t.t) + "</b><small>" + (t.who === "mia" ? T.toYou : T.toAlex) + "</small></span>" + icon("right", 17) + "</button>";
      }).join("") || '<p class="tpEmpty"><b>' + T.clearDay + "</b>" + T.clearDayBody + "</p>") + "</div>" +
      "<h4>" + T.overview + "</h4>" +
      '<div class="tpTwo"><button type="button" class="tpCard" data-do="tab" data-v="todos"><i class="tpBox">' + icon("todos", 18) + "</i><b>" + open.length + "</b><small>" + T.openTasks + '</small></button><button type="button" class="tpCard" data-do="tab" data-v="finance"><i class="tpBox">' + icon("wallet", 18) + "</i><b>" + moneyShort.format(spent) + "</b><small>" + T.spent + "</small></button></div>" +
      "<h4>" + T.lately + "</h4>" +
      '<div class="tpCard">' + S.feed.map(function (f) {
        return '<div class="tpRow"><i class="tpAv alex">A</i><span><b>' + f.t + "</b><small>" + f.s + '</small></span><button type="button" class="tpHeart" data-do="heart" data-v="' + f.id + '" aria-pressed="' + f.hearted + '" aria-label="' + T.heart + '">' + icon("heart", 20) + "</button></div>";
      }).join("") + "</div>";
  }

  function todos() {
    var who = S.person.todos;
    var rows = S.todos.filter(function (t) { return t.who === who; });
    var done = rows.filter(function (t) { return t.done; }).length;
    return '<h3 class="tpTitle">' + T.todos + '</h3><p class="tpSub">' + (who === "mia" ? T.mine : T.theirs) + "</p>" + segmented("todos") +
      '<div class="tpList"><i>' + icon("list", 18) + "</i><span><small>" + T.list + "</small><b>" + T.main + '</b></span><em>' + icon("check", 13) + done + "/" + rows.length + "</em>" + icon("down", 18) + "</div>" +
      rows.map(function (t) {
        var act = S.open === t.id && !t.done;
        return '<div class="tpTodo' + (t.done ? " isDone" : "") + '" data-id="' + t.id + '"><button type="button" class="tpCheck" data-do="check" data-v="' + t.id + '" role="checkbox" aria-checked="' + !!t.done + '"><i>' + icon("check", 15) + "</i><span>" + esc(t.t) + '</span></button><button type="button" class="tpMore" data-do="more" data-v="' + t.id + '" aria-expanded="' + act + '" aria-label="' + T.options + '">' + icon("down", 18) + "</button>" +
          (act ? '<div class="tpActs">' + (who === "mia"
            ? '<button type="button" data-do="assign" data-v="' + t.id + '">' + icon("send", 16) + T.assignAlex + "</button>"
            : '<button type="button" data-do="nudge" data-v="' + t.id + '">' + icon("bell", 16) + T.nudge + "</button>") + "</div>" : "") + "</div>";
      }).join("") +
      '<form class="tpAdd" data-form="todo"><i>' + icon("plus", 14) + '</i><input name="t" maxlength="60" autocomplete="off" enterkeyhint="done" aria-label="' + (who === "mia" ? T.addMine : T.addTheirs) + '" placeholder="' + (who === "mia" ? T.addMine : T.addTheirs) + '"><button type="submit">' + T.add + "</button></form>" + fab("focusTodo", T.add);
  }

  function fab(action, label) {
    return '<button type="button" class="tpFab" data-do="' + action + '" aria-label="' + label + '">' + icon("plus", 26) + "</button>";
  }

  function calendar() {
    var y = now.getFullYear(), m = now.getMonth();
    var first = new Date(y, m, 1);
    var lead = (first.getDay() + 6) % 7;
    var cells = [], i;
    for (i = 0; i < 42; i++) cells.push(new Date(y, m, 1 - lead + i));
    if (cells[35].getMonth() !== m) cells = cells.slice(0, 35);
    if (S.week) {
      var at = cells.map(key).indexOf(S.day);
      if (at < 0) at = cells.map(key).indexOf(key(now));
      cells = cells.slice(Math.floor(at / 7) * 7, Math.floor(at / 7) * 7 + 7);
    }
    var parts = S.day.split("-");
    var selected = new Date(+parts[0], +parts[1], +parts[2]);
    var who = S.person.calendar;
    var list = S.events.filter(function (e) { return e.d === S.day && (e.who === who || e.who === "couple"); })
      .sort(function (a, b) { return a.a < b.a ? -1 : 1; });
    var month = first.toLocaleDateString(locale, { month: "short" }).replace(".", "");
    return '<div class="tpCal"><div class="tpCalH"><b>' + month.charAt(0).toUpperCase() + month.slice(1) + "</b><span>" + y + '</span><button type="button" data-do="week">' + T.switchView + '</button><button type="button" data-do="day" data-v="' + key(now) + '">' + T.today + '</button></div><div class="tpGrid">' +
      T.weekdays.map(function (d) { return "<small>" + d + "</small>"; }).join("") +
      cells.map(function (d) {
        var k = key(d);
        var dots = S.events.filter(function (e) { return e.d === k; }).slice(0, 3);
        return '<button type="button" data-do="day" data-v="' + k + '" class="' + (d.getMonth() !== m ? "out " : "") + (k === key(now) ? "now " : "") + '" aria-pressed="' + (k === S.day) + '" aria-label="' + d.toLocaleDateString(locale, { weekday: "long", month: "long", day: "numeric" }) + '">' + d.getDate() + "<span>" + dots.map(function (e) { return '<i class="' + e.c + '"></i>'; }).join("") + "</span></button>";
      }).join("") + "</div></div>" +
      '<h4 class="tpDay">' + selected.toLocaleDateString(locale, { weekday: "long", month: "short", day: "numeric" }) + "</h4>" + segmented("calendar") +
      (list.map(function (e) {
        return '<div class="tpEvent ' + e.c + '"><span>' + e.a + "<br>" + e.b + "</span><div><b>" + esc(e.t) + "</b><em>" + (e.who === "couple" ? T.couple : e.who === "mia" ? NAME.mia : NAME.alex) + "</em></div></div>";
      }).join("") || '<p class="tpEmpty">' + T.noEvents + "</p>") + fab("event", T.newEvent);
  }

  function donut(rows, total) {
    var r = 74, c = 2 * Math.PI * r, used = 0, sums = {};
    rows.forEach(function (e) { sums[e.cat] = (sums[e.cat] || 0) + e.v; });
    return '<svg class="tpDonut" viewBox="0 0 200 200" role="img" aria-label="' + money.format(total) + '">' + CATS.filter(function (x) { return sums[x[0]]; }).map(function (x) {
      var len = c * sums[x[0]] / total;
      var out = '<circle cx="100" cy="100" r="' + r + '" stroke="' + x[2] + '" stroke-dasharray="' + Math.max(len - 3, 1) + " " + c + '" stroke-dashoffset="' + -used + '"/>';
      used += len;
      return out;
    }).join("") + '<text x="100" y="107">' + money.format(total) + "</text></svg>";
  }

  function finance() {
    var who = S.person.finance;
    var rows = S.expenses.filter(function (e) { return e.who === who; });
    var total = rows.reduce(function (s, e) { return s + e.v; }, 0);
    var b = balance();
    var month = now.toLocaleDateString(locale, { month: "long" });
    return '<h3 class="tpTitle">' + T.finance + "</h3>" + segmented("finance") +
      '<div class="tpBal"><i>' + icon(Math.abs(b) < 0.005 ? "check" : "swap", 18) + "</i><span><small>" + (Math.abs(b) < 0.005 ? T.settled : b > 0 ? T.owes : T.youOwe) + "</small>" + (Math.abs(b) < 0.005 ? "" : '<b class="' + (b > 0 ? "plus" : "minus") + '">' + money.format(Math.abs(b)) + "</b>") + "</span>" + (Math.abs(b) < 0.005 ? "" : '<button type="button" data-do="settle">' + T.settle + "</button>") + "</div>" +
      '<p class="tpMonth"><b>' + month.charAt(0).toUpperCase() + month.slice(1) + "</b><small>" + now.getFullYear() + "</small></p>" + donut(rows, total) +
      rows.map(function (e) {
        var date = day(e.d).toLocaleDateString(locale, { weekday: "short", month: "short", day: "numeric" });
        return '<div class="tpExp"><i style="background:' + cat(e.cat)[2] + '"></i><span><b>' + esc(e.t) + "</b><small>" + date + "</small>" + (e.split && !e.paid ? "<small>" + (who === "mia" ? T.owesYouPart : T.youOwePart) + money.format(e.v / 2) + "</small>" : "") + "</span><strong>" + money.format(e.v) + (e.split ? icon("people", 14) : "") + "</strong></div>";
      }).join("") + fab("expense", T.addExpense);
  }

  /* ---------- Sheets ---------- */
  function sheet() {
    if (!S.sheet) return "";
    var body = "";
    if (S.sheet === "expense") {
      body = '<h3 tabindex="-1">' + T.addExpense + '</h3><form data-form="expense"><label class="tpAmount"><span>' + T.amount + '</span><input name="v" inputmode="decimal" autocomplete="off" placeholder="0" maxlength="7"><b>' + esc(symbol) + "</b></label><label>" + T.expenseTitle + '<input name="t" maxlength="40" autocomplete="off" placeholder="' + T.expenseHint + '"></label><fieldset><legend>' + T.category + '</legend><div class="tpChips">' + CATS.map(function (c, i) {
        return '<label><input type="radio" name="c" value="' + c[0] + '"' + (i === 0 ? " checked" : "") + '><span><i style="background:' + c[2] + '"></i>' + c[1] + "</span></label>";
      }).join("") + '</div></fieldset><label class="tpSwitch">' + T.split + '<em>50/50</em><input type="checkbox" name="s" checked role="switch"><i></i></label><button type="submit" class="tpMain">' + T.save + "</button></form>";
    } else if (S.sheet === "event") {
      body = '<h3 tabindex="-1">' + T.newEvent + '</h3><form data-form="event"><label>' + T.title + '<input name="t" maxlength="40" autocomplete="off" placeholder="' + T.planning + '"></label><fieldset><legend>' + T.when + '</legend><div class="tpChips">' + ["09:00", "12:30", "17:00", "18:30", "20:00"].map(function (h, i) {
        return '<label><input type="radio" name="h" value="' + h + '"' + (i === 3 ? " checked" : "") + "><span>" + h + "</span></label>";
      }).join("") + '</div></fieldset><button type="submit" class="tpMain">' + T.save + "</button></form>";
    } else if (S.sheet === "sync") {
      var y = S.sync;
      var bar = '<div class="tpSteps">' + [0, 1, 2, 3].map(function (i) { return '<i class="' + (i <= y.step ? "on" : "") + '"></i>'; }).join("") + "</div>";
      if (y.step === 0) body = bar + '<h3 tabindex="-1">' + T.moodTitle + "</h3><p>" + T.moodBody + '</p><div class="tpMood">' + ["😮‍💨", "😕", "🙂", "😊", "🥰"].map(function (e, i) { return '<button type="button" data-do="mood" data-v="' + i + '" aria-pressed="' + (y.mood === i) + '" aria-label="' + (i + 1) + '/5">' + e + "</button>"; }).join("") + '</div><button type="button" class="tpMain" data-do="syncNext"' + (y.mood === null ? " disabled" : "") + ">" + T.cont + "</button>";
      if (y.step === 1) body = bar + '<h3 tabindex="-1">' + T.goodTitle + "</h3><p>" + T.goodBody + '</p><form data-form="good"><textarea name="g" rows="4" maxlength="140" aria-label="' + T.goodTitle + '" placeholder="' + T.goodHint + '">' + esc(y.good) + '</textarea><button type="submit" class="tpMain">' + T.submit + "</button></form>";
      if (y.step === 2) body = bar + '<h3 tabindex="-1">' + T.revealTitle + "</h3><p>" + T.revealBody + '</p><div class="tpSay alex"><i class="tpAv alex">A</i><p>' + T.alexGood + "</p></div>" + (y.good ? '<div class="tpSay mia"><p>' + esc(y.good) + '</p><i class="tpAv mia">M</i></div>' : "") + '<button type="button" class="tpMain" data-do="syncNext">' + T.choose + "</button>";
      if (y.step === 3) body = bar + '<h3 tabindex="-1">' + T.promiseTitle + "</h3><p>" + T.promiseBody + "</p>" + T.promises.map(function (p, i) { return '<button type="button" class="tpPromise" data-do="promise" data-v="' + i + '" aria-pressed="' + (y.promise === i) + '"><small>' + T.promiseFrom[i] + "</small>" + p + "</button>"; }).join("") + '<button type="button" class="tpMain" data-do="seal">' + T.seal + "</button>";
      if (y.step === 4) body = '<div class="tpDone">' + beans("cheer") + '<h3 tabindex="-1">' + T.doneTitle + "</h3><small>" + T.donePromise + "</small><b>" + T.promises[y.promise] + '</b><button type="button" class="tpMain" data-do="close">' + T.done + "</button></div>";
    }
    return '<div class="tpShade" data-do="close"></div><div class="tpSheet" role="dialog" aria-label="' + (S.sheet === "sync" ? "Weekly Sync" : S.sheet === "event" ? T.newEvent : T.addExpense) + '"><button type="button" class="tpGrab" data-do="close" aria-label="' + T.close + '"></button>' + body + "</div>";
  }

  function beans(cls) {
    return '<span class="tpBeans ' + cls + '" aria-hidden="true"><svg viewBox="-60 -165 120 175"><use href="#beanYou"/></svg><svg viewBox="-60 -165 120 175"><use href="#beanPartner"/></svg></span>';
  }

  /* ---------- Drawing ---------- */
  var SCREENS = { home: home, todos: todos, calendar: calendar, finance: finance };
  var TABS = ["home", "todos", "calendar", "finance"];
  screen.innerHTML = '<div class="tp"><div class="tpBar" aria-hidden="true"><b>9:41</b><i></i><span><svg width="19" height="13" viewBox="0 0 19 13"><path d="M0 9h3v4H0zM5 6h3v7H5zM10 3h3v10h-3zM15 0h3v13h-3z"/></svg><svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.500" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2"/><path d="M25 4.500v4c.8-.3 1.500-1 1.500-2s-.7-1.700-1.500-2z"/></svg></span></div><div class="tpScroll" tabindex="-1"></div><div class="tpFabSlot"></div><nav class="tpTabs" aria-label="' + l("App tabs", "Kartice aplikacije") + '">' + TABS.map(function (t, i) {
    return '<button type="button" data-do="tab" data-v="' + t + '" aria-label="' + T.tabs[i] + '">' + icon(t === "finance" ? "wallet" : t, 25) + "</button>";
  }).join("") + '</nav><div class="tpSheetSlot"></div></div>';
  var tp = screen.firstChild;
  var scroller = tp.querySelector(".tpScroll");
  var fabSlot = tp.querySelector(".tpFabSlot");
  var sheetSlot = tp.querySelector(".tpSheetSlot");

  function draw(options) {
    var o = options || {};
    var top = scroller.scrollTop;
    scroller.innerHTML = SCREENS[S.tab]();
    fabSlot.innerHTML = "";
    var f = scroller.querySelector(".tpFab");
    if (f) fabSlot.appendChild(f);
    scroller.scrollTop = o.top ? 0 : top;
    if (o.fade && !reduceMotion) {
      scroller.classList.remove("isIn");
      void scroller.offsetWidth;
      scroller.classList.add("isIn");
    }
    tp.querySelectorAll(".tpTabs button").forEach(function (b) {
      if (b.getAttribute("data-v") === S.tab) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    peeks();
  }

  function drawSheet(isNew) {
    sheetSlot.innerHTML = sheet();
    scroller.inert = !!S.sheet;
    var box = sheetSlot.querySelector(".tpSheet");
    if (!box) return;
    if (isNew) box.classList.add("isNew");
    var heading = box.querySelector("h3");
    if (heading) heading.focus({ preventScroll: true });
  }

  /* ---------- Outside the phone: what Alex sees ---------- */
  var note = document.getElementById("peekNote");
  var bal = document.getElementById("peekBalance");
  var together = document.getElementById("peekTogether");
  var you = document.getElementById("beanLeft");
  var partner = document.getElementById("beanRight");

  function peeks() {
    if (bal) {
      var b = balance();
      var even = Math.abs(b) < 0.005;
      bal.querySelector("span").textContent = even ? T.settled : b > 0 ? l("Alex owes Mia", "Alex duguje Miji") : l("Mia owes Alex", "Mia duguje Alexu");
      bal.querySelector("b").textContent = even ? "✓" : money.format(Math.abs(b));
    }
    if (together) {
      var mine = S.todos.filter(function (t) { return t.done && t.who === "mia"; }).length;
      var theirs = S.todos.filter(function (t) { return t.done && t.who === "alex"; }).length;
      together.querySelector("b").textContent = mine + theirs;
      together.querySelector(".m").style.flexGrow = mine + 0.4;
      together.querySelector(".a").style.flexGrow = theirs + 0.4;
      together.querySelector(".r").style.flexGrow = openTodos().length;
    }
  }

  function replay(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.getBoundingClientRect();
    el.classList.add(cls);
  }

  function tell(title, text) {
    if (note) {
      note.querySelector("b").textContent = title;
      note.querySelector("p").textContent = text;
      note.querySelector("time").textContent = T.now;
      replay(note, "isNew");
    }
    replay(you, "wave");
    window.setTimeout(function () { replay(partner, "wave"); }, reduceMotion ? 0 : 320);
    used(title);
  }

  var reported = false;
  function used() {
    if (reported) return;
    reported = true;
    try {
      if (window.posthog && window.posthog.capture) window.posthog.capture("landing_demo_used", { page_path: window.location.pathname, demo_tab: S.tab });
    } catch (_error) { /* The demo works without statistics. */ }
  }

  function find(list, id) { return list.filter(function (x) { return x.id === +id; })[0]; }

  /* ---------- Actions ---------- */
  var ACT = {
    tab: function (v) { S.tab = v; S.open = null; draw({ top: true, fade: true }); used(); },
    person: function (v, el) { S.person[el.getAttribute("data-n")] = v; S.open = null; draw({ fade: true }); },
    check: function (v, el) {
      var t = find(S.todos, v);
      t.done = !t.done;
      S.open = null;
      var row = el.closest(".tpTodo");
      row.classList.toggle("isDone", t.done);
      el.setAttribute("aria-checked", String(t.done));
      if (t.done) { replay(row, "pop"); tell(t.who === "alex" ? T.noteForYou : T.noteCompleted, t.t); }
      peeks();
      window.setTimeout(function () {
        if (S.tab !== "todos") return;
        draw();
        var again = scroller.querySelector('[data-do="check"][data-v="' + v + '"]');
        if (again && document.activeElement === document.body) again.focus({ preventScroll: true });
      }, reduceMotion ? 0 : 520);
    },
    more: function (v) {
      S.open = S.open === +v ? null : +v;
      draw();
      var b = scroller.querySelector('[data-do="more"][data-v="' + v + '"]');
      if (b) b.focus({ preventScroll: true });
    },
    assign: function (v) { var t = find(S.todos, v); t.who = "alex"; S.open = null; draw(); tell(T.noteAssigned, t.t); },
    nudge: function (v) { var t = find(S.todos, v); S.open = null; draw(); tell(T.noteNudge, t.t); },
    heart: function (v) {
      var f = find(S.feed, v);
      f.hearted = !f.hearted;
      draw();
      var b = scroller.querySelector('[data-do="heart"][data-v="' + v + '"]');
      if (b) { b.focus({ preventScroll: true }); if (f.hearted) replay(b, "pop"); }
      if (f.hearted) tell(T.noteHeart, f.s);
    },
    day: function (v) { S.day = v; draw(); var b = scroller.querySelector('.tpGrid [data-v="' + v + '"]'); if (b) b.focus({ preventScroll: true }); },
    week: function () { S.week = !S.week; draw(); },
    settle: function () { S.expenses.forEach(function (e) { e.paid = true; }); draw(); tell(T.noteSettled, l("Balance", "Stanje") + ": " + money.format(0)); },
    focusTodo: function () { var i = scroller.querySelector(".tpAdd input"); i.focus({ preventScroll: true }); scroller.scrollTop = scroller.scrollHeight; },
    expense: function () { S.sheet = "expense"; drawSheet(true); },
    event: function () { S.sheet = "event"; drawSheet(true); },
    sync: function () { S.sheet = "sync"; S.sync.step = S.sync.done ? 4 : 0; drawSheet(true); used(); },
    mood: function (v) { S.sync.mood = +v; drawSheet(); var b = sheetSlot.querySelector('[data-do="mood"][data-v="' + v + '"]'); if (b) b.focus({ preventScroll: true }); },
    syncNext: function () { S.sync.step += 1; drawSheet(); },
    promise: function (v) { S.sync.promise = +v; drawSheet(); var b = sheetSlot.querySelector('[data-do="promise"][data-v="' + v + '"]'); if (b) b.focus({ preventScroll: true }); },
    seal: function () { S.sync.step = 4; S.sync.done = true; draw(); drawSheet(); tell(T.notePromise, T.promises[S.sync.promise]); },
    close: function () { S.sheet = null; drawSheet(); }
  };

  tp.addEventListener("click", function (event) {
    var el = event.target.closest("[data-do]");
    if (!el || !tp.contains(el)) return;
    ACT[el.getAttribute("data-do")](el.getAttribute("data-v"), el);
  });
  tp.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && S.sheet) { event.stopPropagation(); ACT.close(); }
  });

  tp.addEventListener("submit", function (event) {
    event.preventDefault();
    var form = event.target;
    var kind = form.getAttribute("data-form");
    var text = form.elements.t ? form.elements.t.value.trim() : "";
    if (kind === "todo") {
      if (!text) { form.elements.t.focus({ preventScroll: true }); return; }
      var who = S.person.todos;
      S.todos.push({ id: ++nextId, who: who, t: text });
      draw();
      scroller.scrollTop = scroller.scrollHeight;
      scroller.querySelector(".tpAdd input").focus({ preventScroll: true });
      tell(who === "alex" ? T.noteAssigned : T.noteAdded, text);
    }
    if (kind === "good") { S.sync.good = form.elements.g.value.trim(); ACT.syncNext(); }
    if (kind === "event") {
      if (!text) { form.elements.t.focus({ preventScroll: true }); return; }
      var h = form.elements.h.value;
      S.events.push({ id: ++nextId, d: S.day, a: h, b: ("0" + (+h.slice(0, 2) + 1)).slice(-2) + h.slice(2), t: text, who: "couple", c: "lavender" });
      S.sheet = null; drawSheet(); draw();
      tell(T.noteEvent, text);
    }
    if (kind === "expense") {
      var v = Math.round(parseFloat(form.elements.v.value.replace(",", ".")) * 100) / 100;
      if (!(v > 0)) { form.elements.v.focus({ preventScroll: true }); form.querySelector(".tpAmount").classList.add("isWrong"); return; }
      var c = cat(form.elements.c.value);
      S.expenses.unshift({ id: ++nextId, who: "mia", cat: c[0], t: text || c[1], v: v, split: form.elements.s.checked, d: 0 });
      S.person.finance = "mia"; S.sheet = null; drawSheet(); draw();
      tell(T.noteExpense, (text || c[1]) + ", " + money.format(v));
    }
  });

  var reset = document.getElementById("demoReset");
  if (reset) reset.addEventListener("click", function () {
    start(); drawSheet(); draw({ top: true, fade: true });
    if (note) {
      note.querySelector("b").textContent = T.noteAssigned;
      note.querySelector("p").textContent = S.todos[4].t;
    }
  });

  start();
  draw({ top: true });
  root.classList.add("isLive");
})();
