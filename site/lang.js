// The words of the page in both languages, and the language and theme buttons.
// English page text lives in the HTML. EN holds only what the scripts write.
// The Sinhala started as a Gemini translation and was corrected by hand.
const UI = (() => {
  const EN = {
    darkOn: "Turn on dark mode",
    darkOff: "Turn off dark mode",
    start: "Old numbers look like 905610000V. New ones have 12 digits.",
    pasteFail: "Your browser did not allow pasting. Press and hold in the box, or press Ctrl+V.",
    pasteEmpty: "There is no text to paste. Copy a NIC number first.",
    p_year: "Birth year",
    p_day: "Day {n}, {sex}",
    p_dayEmpty: "Day, sex",
    p_serial: "Serial number",
    p_check: "Check digit",
    p_voter: "Voter",
    p_nonvoter: "Non-voter",
    p_letter: "Letter",
    s_yearOld: "Born in {y}. Old cards leave out the 19.",
    s_yearNew: "Born in {y}.",
    s_yearEmpty: "The year of birth.",
    s_female: "Above 500, so female. {code} - 500 = day {n}, {date}.",
    s_male: "Below 500, so male. Day {n} of the year is {date}.",
    s_dayEmpty: "Day of the year. Women have 500 added.",
    s_serial: "Separates people with the same birthday.",
    s_check: "Meant to catch typing mistakes.",
    s_v: "Could vote when the card was issued.",
    s_x: "Could not vote when the card was issued.",
    s_none: "New NICs have no V or X.",
    s_letterEmpty: "V or X: voter or not. Only on old NICs.",
    birthday: "Birthday",
    waiting: "Waiting for a number",
    bornOn: "Born on a {w}",
    sex: "Sex",
    female: "Female",
    male: "Male",
    age: "Age",
    next: "Next birthday",
    card: "Card type",
    asNew: "As a new NIC",
    asOld: "As an old NIC",
    other: "Other format",
    year1: "{n} year",
    yearN: "{n} years",
    month1: "{n} month",
    monthN: "{n} months",
    day1: "{n} day",
    dayN: "{n} days",
    bornToday: "Born today",
    today: "Today",
    tomorrow: "Tomorrow",
    inDays: "In {d}",
    inMonths: "In {m}",
    inMonthsDays: "In {m}, {d}",
    turnsToday: "Turns {n}",
    turning: "Turning {n}",
    cardOld: "Old NIC",
    cardNew: "New NIC",
    before2016: "Issued before 2016",
    since2016: "12 digits, used since 2016",
    none: "None",
    onlyNew: "Only fits the new format",
    vOrX: "{n} + V or X",
    okOld: "Old NIC. Born {date}, {sex}.",
    okNew: "New NIC. Born {date}, {sex}."
  };
  const SI = {
    b_find: "සොයන්න",
    b_info: "විස්තර",
    b_paste: "අලවන්න",
    b_clear: "මකන්න",
    b_old: "පැරණි",
    b_new: "අලුත්",
    try: "උදාහරණ",
    darkOn: "අඳුරු මාදිලියට මාරු වන්න",
    darkOff: "ආලෝක මාදිලියට මාරු වන්න",
    title: "හැඳුනුම්පත් අංකය ඇතුළත් කරන්න",
    start: "පැරණි හැඳුනුම්පත් අංක 905610000V වැනි වන අතර, අලුත් අංකවල ඉලක්කම් 12ක් ඇත.",
    pasteFail: "ඔබේ බ්‍රවුසරය මඟින් ඇලවීමට (paste) ඉඩ ලබා නොදේ. කොටුව මත ස්පර්ශ කරගෙන සිටින්න, නැතහොත් Ctrl+V ඔබන්න.",
    pasteEmpty: "ඇලවීමට කිසිවක් නැත. මුලින්ම හැඳුනුම්පත් අංකයක් කොපි කරගන්න.",
    noteWrong: "<b>මෙහි ඇති විස්තර වැරදි විය හැක.</b> හැඳුනුම්පත් අංකය සෑදෙන ආකාරය පැහැදිලි කරන නිල ලේඛනයක් අපට හමු නොවූ නිසා, වැදගත් කරුණු සඳහා උප්පැන්න සහතිකය පරීක්ෂා කරන්න.",
    noteWhy: "විස්තර වැරදි විය හැක්කේ ඇයි?",
    notePrivate: "ඔබ ඇතුළත් කරන අංකය ඔබගේ බ්‍රවුසරයෙන් පිටතට යන්නේ නැත. මෙය රජයේ වෙබ් අඩවියක් නොවේ.",
    p_year: "උපන් වර්ෂය",
    p_day: "දිනය {n}, {sex}",
    p_dayEmpty: "දිනය, ස්ත්‍රී/පුරුෂ",
    p_serial: "අනුක්‍රමික අංකය",
    p_check: "පරීක්ෂක අංකය",
    p_voter: "ඡන්දය ඇත",
    p_nonvoter: "ඡන්දය නැත",
    p_letter: "අකුර",
    s_yearOld: "උපත {y} වසරේ. පැරණි කාඩ්පත්වල 19 සඳහන් නොවේ.",
    s_yearNew: "උපත {y} වසරේ.",
    s_yearEmpty: "උපන් වර්ෂය.",
    s_female: "500ට වැඩි නිසා ගැහැණු. {code} - 500 = {n} වන දිනය, එනම් {date}.",
    s_male: "500ට අඩු නිසා පිරිමි. වසරේ {n} වන දිනය {date} වේ.",
    s_dayEmpty: "වසරේ දිනය. කාන්තාවන් සඳහා 500ක් එකතු කරනු ලැබේ.",
    s_serial: "එකම දිනක උපන් අය වෙන් කර හඳුනා ගැනීමට.",
    s_check: "ටයිප් කිරීමේ වැරදි හඳුනා ගැනීමට.",
    s_v: "කාඩ්පත නිකුත් කරන විට ඡන්දය දීමට හැකි විය.",
    s_x: "කාඩ්පත නිකුත් කරන විට ඡන්දය දීමට නොහැකි විය.",
    s_none: "අලුත් හැඳුනුම්පත්වල V හෝ X අකුරු නැත.",
    s_letterEmpty: "V හෝ X: ඡන්දය ඇති/නැති බව. පැරණි හැඳුනුම්පත්වල පමණක් ඇත.",
    birthday: "උපන්දිනය",
    waiting: "අංකයක් ඇතුළත් කරන්න",
    bornOn: "උපන්නේ {w} දිනකයි",
    sex: "ස්ත්‍රී / පුරුෂ",
    female: "ගැහැණු",
    male: "පිරිමි",
    age: "වයස",
    next: "ඊළඟ උපන්දිනය",
    card: "කාඩ්පත් වර්ගය",
    asNew: "අලුත් හැඳුනුම්පතක් ලෙස",
    asOld: "පැරණි හැඳුනුම්පතක් ලෙස",
    other: "වෙනත් ආකාරය",
    year1: "වසර {n}",
    yearN: "වසර {n}",
    month1: "මාස {n}",
    monthN: "මාස {n}",
    day1: "දින {n}",
    dayN: "දින {n}",
    bornToday: "අද උපන්",
    today: "අද",
    tomorrow: "හෙට",
    inDays: "දින {days}කින්",
    inMonths: "මාස {months}කින්",
    inMonthsDays: "මාස {months}යි දින {days}කින්",
    turnsToday: "වයස {n} වේ",
    turning: "වයස {n} වේ",
    before2016: "2016ට පෙර",
    since2016: "2016 සිට",
    none: "නැත",
    onlyNew: "ගැලපෙන්නේ අලුත් අංක ක්‍රමයට පමණි",
    vOrX: "{n} + V හෝ X",
    okOld: "පැරණි හැඳුනුම්පතකි. උපත {date}, {sex}.",
    okNew: "අලුත් හැඳුනුම්පතකි. උපත {date}, {sex}.",
    e_after: "පැරණි හැඳුනුම්පතක් V හෝ X අකුරෙන් අවසන් වේ. ඉන් පසුව ඇති කොටස් ඉවත් කරන්න.",
    e_oldCount: "පැරණි හැඳුනුම්පතක {l} අකුරට පෙර ඉලක්කම් 9ක් තිබිය යුතුය. මෙහි ඇත්තේ {n} කි.",
    e_chars: "ඉලක්කම් පමණක් භාවිතා කරන්න. පැරණි හැඳුනුම්පතක් නම් අගට V හෝ X එක් කරන්න.",
    e_long: "අලුත් හැඳුනුම්පතක ඉලක්කම් 12ක් තිබිය යුතුය. මෙහි ඇත්තේ {n} කි.",
    w_short: "දැනට ඇති ඉලක්කම්: {n}. පැරණි අංකයක ඉලක්කම් 9ක් හා අකුරක් ද, අලුත් එකක 12ක් ද ඇත.",
    w_new: "දැනට ඇති ඉලක්කම්: {n}. අලුත් හැඳුනුම්පතකට 12ක් අවශ්‍යයි.",
    w_nine: "දැනට ඉලක්කම් 9කි. පැරණි එකක් සඳහා V හෝ X එක් කරන්න, නැතිනම් අලුත් එකක් සඳහා දිගටම ටයිප් කරන්න.",
    e_year: "උපන් වර්ෂය {y} ලෙස දැක්වේ, එය විය නොහැක. මුල් ඉලක්කම් 4 පරීක්ෂා කරන්න.",
    e_day: "{code} යන දින අංකය වැරදිය. එය පිරිමි සඳහා 001-366 හෝ ගැහැණු සඳහා 501-866 විය යුතුය.",
    e_leap: "{code} අංකයෙන් පෙබරවාරි 29 අදහස් වේ, නමුත් {y} අධික අවුරුද්දක් නොවේ. ඉලක්කම් පරීක්ෂා කරන්න.",
    e_future: "මෙහි පෙන්වන {date} දිනය අනාගත දිනයකි. ඉලක්කම් පරීක්ෂා කරන්න.",
    i_title: "හැඳුනුම්පත් අංකය සෑදී ඇති ආකාරය",
    i_intro: "හැඳුනුම්පත් අංකයක උපන් වර්ෂය සහ වසරේ දින අංකය ඇතුළත් වේ. ජනවාරි 1 වනදා 1 වන දිනය ලෙස ගැනේ. කාන්තාවන් සඳහා දින අංකයට 500ක් එකතු කරනු ලැබේ. උදාහරණයකට, 061 යනු මාර්තු 1 උපන් පිරිමියෙකු වන අතර 561 යනු එම දිනම උපන් කාන්තාවකි.",
    i_parts: "එක් එක් කොටසේ තේරුම",
    i_part: "කොටස",
    i_2: "ඉලක්කම් 2",
    i_3: "ඉලක්කම් 3",
    i_4: "ඉලක්කම් 4",
    i_1: "ඉලක්කම් 1",
    i_dayrow: "දිනය සහ ලිංගය",
    i_vx: "V හෝ X",
    i_since: "ඉලක්කම් 12 අංකය 2016 සිට භාවිත කෙරේ. පැරණි කාඩ්පතක V යනු කාඩ්පත නිකුත් කරන විට ඡන්දය දීමට හැකි වූ බවයි. X යනු එසේ නොහැකි වූ බවයි.",
    i_example: "නිදසුනක්: 905610000V",
    i_ex1: "<b class=\"year\">90</b> යනු උපන් වර්ෂයයි (1990).",
    i_ex2: "<b class=\"day\">561</b> යනු 500ට වැඩි අංකයක් නිසා මෙය කාන්තාවකි. 500ක් අඩු කළ විට දින අංකය 61 වේ.",
    i_ex3: "ජනවාරි මාසයට දින 31ක් ඇති අතර පෙබරවාරි මාසයට දින 29ක් ගණනය කෙරේ. එවිට එකතුව 60ක් වන අතර, 61 වන දිනය මාර්තු 1 වනදා වේ.",
    i_ex4: "<b class=\"serial\">000</b> යනු අනුක්‍රමික අංකයයි, <b class=\"check\">0</b> පරීක්ෂක අංකය වන අතර <b class=\"letter\">V</b> යනු ඇයට ඡන්දය දීමට හැකි වූ බවයි.",
    i_wrong: "විස්තර වැරදි විය හැක්කේ ඇයි?",
    i_w1: "මේ සම්බන්ධ නිල ලේඛනයක් අපට හමු නොවීය. මෙම තොරතුරු ලබාගත්තේ රජයේ වෙබ් අඩවියක ඇති අංක පරීක්ෂකයකින් සහ සංවර්ධකයන් විසින් රජයේ ගැසට් පත්‍ර ඇසුරින් පරීක්ෂා කරන ලද දත්තවලිනි.",
    i_w2: "පරීක්ෂක අංකය (check digit) ගණනය කරන ක්‍රමය ප්‍රසිද්ධ කර නැත. එබැවින් වැරදි අංකයක් වුවද නිවැරදි එකක් ලෙස පෙනී යාමට සහ වෙනත් අයෙකුගේ උපන්දිනය පෙන්වීමට ඉඩ තිබේ.",
    i_w3: "හැඳුනුම්පතක් නිකුත් කරන විට උපන්දිනය වැරදියට ඇතුළත් වී තිබුණහොත්, මෙම අංකයෙන් පෙන්වන්නේද එම වැරදි උපන්දිනයම වේ.",
    i_trust: "මෙහි පෙන්වන උපන්දිනය සහ උප්පැන්න සහතිකයේ උපන්දිනය වෙනස් නම්, සැමවිටම උප්පැන්න සහතිකය විශ්වාස කරන්න. අංකය මෙහි නිවැරදිව පෙන්වීම හැඳුනුම්පත සත්‍ය එකක් බවට සහතිකයක් නොවේ.",
    i_off: "සමහර වෙබ් අඩවිවල උපන්දිනය දිනකින් වෙනස් වන්නේ ඇයි?",
    i_offText: "හැඳුනුම්පත් අංකවල පෙබරවාරි මාසයට සෑම වසරකම දින 29ක් ගණන් ගනී, දින 28ක් ඇති වසරවල පවා. සාමාන්‍ය දින දර්ශනය භාවිත කරන වෙබ් අඩවි, එවැනි වසරවල පෙබරවාරියෙන් පසු උපන්දින බොහොමයක් දිනකින් වැරදියට පෙන්වයි. මෙම වෙබ් අඩවිය ගණනය කරන්නේ හැඳුනුම්පත් ක්‍රමයටයි.",
    i_not: "මෙම අංකයේ ඇතුළත් නොවන දේ",
    i_notText: "මෙහි නම, ලිපිනය, දිස්ත්‍රික්කය හෝ හැඳුනුම්පත නිකුත් කළ දිනය ඇතුළත් නොවේ.",
    i_sources: "මූලාශ්‍ර",
    i_s1: "මාතලේ දිස්ත්‍රික් රජයේ වෙබ් අඩවියකි. එහි කේතය පෙබරවාරි මාසයට දින 29ක් ගණන් ගනී, 500ට වැඩි දින අංක කාන්තාවන් ලෙස හඳුනා ගනී. අපගේ ගණනය කිරීමේ ප්‍රධාන මූලාශ්‍රය මෙයයි.",
    i_s2: "2026 දෙසැම්බර් 21 දින අංක 2520/02 දරන අති විශේෂ ගැසට් පත්‍රයේ ඇති හැඳුනුම්පත් අංක සහ උපන්දින සංවර්ධකයකු සසඳා ඇත. සාමාන්‍ය වසරක පෙබරවාරියෙන් පසු උපන් අය 112 දෙනකුගෙන් 107 දෙනකුගේම අංක පෙබරවාරියට දින 29ක් ගණන් ගනී.",
    i_s3: "60 වන දිනය පෙබරවාරි 29 සහ 61 වන දිනය මාර්තු 1 වන්නේ ඇයි දැයි පැහැදිලි කරන, වෙනත් වෙබ් අඩවියක නිවැරදි කිරීමකි.",
    i_s4: "පැරණි සහ නව අංකවල කොටස්, V සහ X අකුරුවල තේරුම සහ 2016 දී සිදු වූ වෙනස.",
    docTitle: "හැඳුනුම්පත් අංක පරීක්ෂකය: ශ්‍රී ලංකා හැඳුනුම්පත් අංකයෙන් උපන්දිනය සහ විස්තර සොයන්න",
    docTitleInfo: "ශ්‍රී ලංකා හැඳුනුම්පත් අංකයක තේරුම | හැඳුනුම්පත් අංක පරීක්ෂකය",
    cardOld: "පැරණි හැඳුනුම්පත",
    cardNew: "අලුත් හැඳුනුම්පත"
  };
  const SI_MONTHS = ["ජනවාරි", "පෙබරවාරි", "මාර්තු", "අප්‍රේල්", "මැයි", "ජූනි", "ජූලි", "අගෝස්තු", "සැප්තැම්බර්", "ඔක්තෝබර්", "නොවැම්බර්", "දෙසැම්බර්"];
  const SI_WORDS = {
    Sunday: "ඉරිදා",
    Monday: "සඳුදා",
    Tuesday: "අඟහරුවාදා",
    Wednesday: "බදාදා",
    Thursday: "බ්‍රහස්පතින්දා",
    Friday: "සිකුරාදා",
    Saturday: "සෙනසුරාදා"
  };
  const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const root = document.documentElement;
  const sinhala = () => root.lang === 'si';
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  const fill = (text, values = {}) => text.replace(/\{(\w+)\}/g, (all, key) => values[key] ?? all);

  const t = (key, values) => fill((sinhala() ? SI : EN)[key], values);
  const word = english => sinhala() ? SI_WORDS[english] : english;
  // Sinhala dates put the year first: 1990 මාර්තු 1
  const date = ({ year, month, day }, withYear = true) => sinhala()
    ? `${withYear ? year + ' ' : ''}${SI_MONTHS[month]} ${day}`
    : `${day} ${EN_MONTHS[month]}${withYear ? ' ' + year : ''}`;
  // nic.js explains problems in English and gives the key and values for Sinhala.
  const problem = r => sinhala() ? fill(SI[r.key], { ...r.values, date: r.values.birth && date(r.values.birth) }) : r.message;

  const collect = parent => [...parent.querySelectorAll('[data-t]')].map(e => [e, e.dataset.t, e.innerHTML]);
  const parts = collect(document);
  const page = () => document.body.classList.contains('info') ? 'info' : 'home';
  const titles = { [page()]: document.title };
  const themeButton = document.getElementById('theme'), langButton = document.getElementById('lang');

  function labelTheme() {
    themeButton.setAttribute('aria-label', t(root.dataset.theme === 'dark' ? 'darkOff' : 'darkOn'));
    themeButton.title = themeButton.getAttribute('aria-label');
  }
  function translate(list) {
    for (const [e, key, english] of list) e.innerHTML = sinhala() ? SI[key] : english;
  }
  function setTitle() {
    document.title = sinhala() ? SI[page() === 'info' ? 'docTitleInfo' : 'docTitle'] : titles[page()];
  }
  // pages.js adds the other page after this one has loaded.
  function addPage(name, nodes, title) {
    const added = nodes.flatMap(collect);
    parts.push(...added);
    titles[name] = title;
    translate(added);
  }
  function apply() {
    translate(parts);
    setTitle();
    langButton.textContent = sinhala() ? 'English' : 'සිංහල';
    langButton.lang = sinhala() ? 'en' : 'si';
    labelTheme();
    root.classList.remove('wait');
  }

  themeButton.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    save('theme', root.dataset.theme);
    labelTheme();
  });
  langButton.addEventListener('click', () => {
    root.lang = sinhala() ? 'en' : 'si';
    save('lang', root.lang);
    apply();
    document.dispatchEvent(new Event('language'));
  });
  apply();
  return { t, word, date, problem, addPage, setTitle };
})();
