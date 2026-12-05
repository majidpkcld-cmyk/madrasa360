'use strict';
// ഭാഷകൾ: [മലയാളം, English, العربية]
const T = {
  dashboard:['ഡാഷ്‌ബോർഡ്','Dashboard','لوحة التحكم'],
  setup:['മദ്റസ സെറ്റപ്പ്','Madrasa Setup','إعداد المدرسة'],
  students:['വിദ്യാർത്ഥികൾ','Students','الطلاب'],
  teachers:['ഉസ്താദുമാർ','Teachers','المعلمون'],
  parents:['രക്ഷിതാക്കൾ','Parents','أولياء الأمور'],
  academic:['അക്കാദമികം','Academics','الشؤون الأكاديمية'],
  attendance:['ഹാജർ','Attendance','الحضور'],
  exams:['പരീക്ഷകൾ','Examinations','الاختبارات'],
  islamic:['ദീനീ പഠനം','Islamic Education','التعليم الإسلامي'],
  fees:['ഫീസും കണക്കും','Fees & Finance','الرسوم والمالية'],
  messages:['അറിയിപ്പുകൾ','Communication','التواصل'],
  reports:['റിപ്പോർട്ടുകൾ','Reports','التقارير'],
  demo:['ഇത് സാമ്പിൾ ഡാറ്റയാണ്. ഡാറ്റാബേസ് ബന്ധിപ്പിച്ചിട്ടില്ല.','Sample data only. No database connected.','بيانات تجريبية فقط. لا توجد قاعدة بيانات.'],
  soon:['ഭാവി സൗകര്യം — ഘട്ടം','Future feature — Phase','ميزة قادمة — المرحلة'],
  name:['മദ്റസയുടെ പേര്','Madrasa name','اسم المدرسة'],
  address:['വിലാസം','Address','العنوان'],
  phone:['ഫോൺ','Phone','الهاتف'],
  year:['അധ്യയന വർഷം','Academic year','العام الدراسي'],
  save:['സേവ് ചെയ്യുക','Save','حفظ'],
  saved:['ഈ ഉപകരണത്തിൽ സേവ് ചെയ്തു','Saved on this device','تم الحفظ على هذا الجهاز'],
  nosave:['ഈ ബ്രൗസറിൽ സേവ് ചെയ്യാൻ കഴിഞ്ഞില്ല','Could not save in this browser','تعذر الحفظ في هذا المتصفح'],
  local:['ഈ വിവരങ്ങൾ ഈ ഉപകരണത്തിൽ മാത്രം നിൽക്കും.','These details stay on this device only.','تبقى هذه البيانات على هذا الجهاز فقط.'],
  present:['ഇന്നത്തെ ഹാജർ','Present today','الحاضرون اليوم'],
  pending:['ഫീസ് കുടിശ്ശിക','Pending fees','الرسوم المتأخرة'],
  install:['ഇൻസ്റ്റാൾ: Android/കമ്പ്യൂട്ടർ — ബ്രൗസർ മെനുവിൽ "Install app". iPhone — Safari → Share → Add to Home Screen.','Install: Android/computer — browser menu → Install app. iPhone — Safari → Share → Add to Home Screen.','التثبيت: من قائمة المتصفح اختر تثبيت التطبيق. آيفون: Safari ← مشاركة ← إضافة إلى الشاشة الرئيسية.']
};
// [പേജ്, നിർമ്മിക്കുന്ന ഘട്ടം]
const PAGES = [['dashboard',0],['setup',0],['students',4],['teachers',4],['parents',4],['academic',5],['attendance',5],['exams',5],['islamic',6],['fees',7],['messages',7],['reports',8]];

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function store(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}

// ഡാറ്റാ ലെയർ: ഓരോ മദ്റസയുടെയും സ്വന്തം ഡാറ്റാബേസ് പിന്നീട് ഇവിടെ മാത്രം ബന്ധിപ്പിക്കും
const db = {
  getMadrasa: () => load('m360.madrasa', {}),
  saveMadrasa: data => store('m360.madrasa', data),
  getStats: () => ({ students:248, teachers:12, present:231, pending:'₹18,500' })
};

const $ = id => document.getElementById(id);
const langs = ['ml','en','ar'];
let lang = load('m360.lang','ml');
if (!langs.includes(lang)) lang = 'ml';
const t = key => T[key][langs.indexOf(lang)];

function render() {
  const found = PAGES.find(p => p[0] === location.hash.slice(1)) || PAGES[0];
  const [page, phase] = found;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $('brand').textContent = db.getMadrasa().name || 'MADRASA 360';
  $('lang').value = lang;
  $('nav').innerHTML = PAGES.map(([p]) => `<a href="#${p}" class="${p === page ? 'active' : ''}">${t(p)}</a>`).join('');
  const main = $('main');
  main.innerHTML = `<h2>${t(page)}</h2>`;
  if (page === 'dashboard') {
    const s = db.getStats();
    const cards = [['students',s.students],['teachers',s.teachers],['present',s.present],['pending',s.pending]];
    main.innerHTML += `<p class="note">${t('demo')}</p><div class="grid">${cards.map(([k,v]) => `<div class="card">${t(k)}<b>${v}</b></div>`).join('')}</div><p class="card">${t('install')}</p>`;
  } else if (page === 'setup') {
    main.innerHTML += `<p class="note">${t('local')}</p><form class="card">${['name','address','phone','year'].map(f => `<label>${t(f)}<input name="${f}" ${f === 'phone' ? 'type="tel" pattern="[0-9+ ]{7,15}"' : ''} required></label>`).join('')}<button class="primary">${t('save')}</button> <span role="status"></span></form>`;
    const form = main.querySelector('form');
    const data = db.getMadrasa();
    for (const input of form.querySelectorAll('input')) input.value = data[input.name] || '';
    form.onsubmit = e => {
      e.preventDefault();
      const values = Object.fromEntries(new FormData(form));
      const ok = db.saveMadrasa(values);
      if (ok) $('brand').textContent = values.name;
      form.querySelector('[role=status]').textContent = t(ok ? 'saved' : 'nosave');
    };
  } else {
    main.innerHTML += `<p class="card">${t('soon')} ${phase}</p>`;
  }
  $('nav').classList.remove('open');
}

document.body.classList.toggle('dark', load('m360.dark', false) === true);
$('menuBtn').onclick = () => $('nav').classList.toggle('open');
$('themeBtn').onclick = () => store('m360.dark', document.body.classList.toggle('dark'));
$('lang').onchange = e => { lang = e.target.value; store('m360.lang', lang); render(); };
window.addEventListener('hashchange', render);
render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(console.warn);
