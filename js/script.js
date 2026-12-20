/* ========================================
   1. DOM SELECTORS
======================================== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];


/* ========================================
   2. LANGUAGE DATA
======================================== */

const T = {

    en: {
        nav_home: 'HOME',
        nav_about: 'ABOUT',
        nav_projects: 'PROJECTS',
        nav_contact: 'CONTACT',

        home_title: 'Damphatsakon Phosom',
        home_b1s: 'Resume',
        home_b1: 'Download Resume',
        home_b2: 'View Projects',
        home_b3: 'Contact Me',

        about_h: 'ABOUT',
        about_p1: 'Skilled in game development using Unity and C#, with experience in developing gameplay systems such as combat mechanics, character controls, attack systems, and game logic. Familiar with 3D modeling, rigging, and animation using Blender, as well as importing and implementing 3D models and animations in Unity. Focused on creating functional gameplay systems and integrating visual assets into interactive gaming experiences.',
        about_p2: '" I believe that the most valuable skill is not simply what I already know, but my ability and willingness to learn new things. I see every opportunity as a chance to gain knowledge, improve myself, and continue growing without limits. "',

        tab_a: 'PROJECTS',
        tab_b: 'PERFORMANCE',
        perf_total: 'Total works',
        perf_tools: 'Works by tool',
        perf_share: 'Share of works',
        perf_skills: 'Skill profile',
        perf_unit: 'works',

        more: 'MORE ▸',
        less: 'LESS ▴',

        contact_h: 'CONTACT',
        contact_p: 'For further inquiries or additional information, please feel free to contact me through the channels below.',

        f_name: 'Name',
        f_mail: 'Email',
        f_msg: 'Message',
        f_send: 'Send',

        e_req: 'Please fill in every field.',
        e_mail: 'Please enter a valid email.',
        ok: 'Opening Gmail in a new tab…',
    },

    th: {
        nav_home: 'หน้าแรก',
        nav_about: 'เกี่ยวกับ',
        nav_projects: 'ผลงาน',
        nav_contact: 'ติดต่อ',

        home_title: 'ดามพ์ภัสกร โพธิ์สม',
        home_b1s: 'เรซูเม่',
        home_b1: 'ดาวน์โหลดเรซูเม่',
        home_b2: 'ดูผลงาน',
        home_b3: 'ติดต่อฉัน',

        about_h: 'เกี่ยวกับ',
        about_p1: 'มีทักษะด้านการพัฒนาเกมด้วย Unity และภาษา C# พร้อมประสบการณ์ในการพัฒนาระบบต่าง ๆ ภายในเกม เช่น ระบบต่อสู้ การควบคุมตัวละคร ระบบโจมตี และระบบการทำงานของเกม รวมถึงมีความรู้ด้านการสร้างโมเดล 3D การทำ Rigging และ Animation ด้วยโปรแกรม Blender ตลอดจนการนำเข้าและประยุกต์ใช้โมเดล 3D และแอนิเมชันภายใน Unity โดยมุ่งเน้นการพัฒนาระบบเกมให้สามารถทำงานได้อย่างมีประสิทธิภาพ และผสมผสานองค์ประกอบด้านภาพเข้ากับประสบการณ์การเล่นเกมแบบอินเทอร์แอ็กทีฟ',
        about_p2: '" ผมเชื่อว่าทักษะที่สำคัญที่สุดไม่ใช่เพียงทักษะที่ผมมีอยู่ในปัจจุบัน แต่คือความสามารถในการเปิดรับและเรียนรู้สิ่งใหม่ ๆ อยู่เสมอ เพราะผมเชื่อว่าทุกโอกาสคือการได้เรียนรู้ พัฒนาตนเอง และก้าวไปข้างหน้าอย่างไม่หยุดยั้ง "',

        tab_a: 'ผลงาน',
        tab_b: 'ผลการทำงาน',
        perf_total: 'จำนวนงานทั้งหมด',
        perf_tools: 'จำนวนงานแยกตามโปรแกรม',
        perf_share: 'สัดส่วนงานที่ใช้โปรแกรม',
        perf_skills: 'ทักษะจากผลงาน',
        perf_unit: 'งาน',

        more: 'ดูเพิ่ม ▸',
        less: 'ย่อ ▴',

        contact_h: 'ติดต่อ',
        contact_p: 'หากต้องการสอบถามข้อมูลเพิ่มเติม สามารถติดต่อได้ตามช่องทางด้านล่าง',

        f_name: 'ชื่อ',
        f_mail: 'อีเมล',
        f_msg: 'ข้อความ',
        f_send: 'ส่ง',

        e_req: 'กรุณากรอกข้อมูลให้ครบ',
        e_mail: 'กรุณากรอกอีเมลให้ถูกต้อง',
        ok: 'กำลังเปิดหน้าเขียนจดหมายใน Gmail…',
    }

};


/* ========================================
   3. GLOBAL VARIABLES
======================================== */

let lang = 'en';

try {
    lang = localStorage.getItem('lang') || 'en';
} catch (e) {}

let tab = 'a';
let all = false;

// ไฟล์เรซูเม่ตามภาษา (path และชื่อไฟล์ที่ผู้ใช้จะได้รับ)
const RESUME = {
    en: { file: 'assets/files/Demo_Lelina_Resume_en.pdf', name: 'Demo_Lelina_Resume_en.pdf' },
    th: { file: 'assets/files/Demo_Lelina_Resume_th.pdf', name: 'Demo_Lelina_Resume_th.pdf' }
};
// อีเมลที่รับข้อความจากฟอร์ม
const CONTACT_EMAIL = 'dump2748@gmail.com';   // <-- เปลี่ยนเป็นอีเมลจริงของคุณ
// องค์ประกอบของหน้าต่างโปรเจกต์ (ประกาศไว้ต้นไฟล์ เพื่อให้ทุกฟังก์ชันเรียกใช้ได้)
const modal = $('#modal');
const mImg = $('#mImg');

// ถ้า index.html ยังไม่มี <video> / <iframe> ให้สร้างเองอัตโนมัติ
function ensureMediaEl(id, tag, attrs) {

    let el = $('#' + id);

    if (!el) {

        el = document.createElement(tag);
        el.id = id;

        Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));

        el.hidden = true;

        $('.modal-img').appendChild(el);

    }

    return el;

}

const mVideo = ensureMediaEl('mVideo', 'video', {
    controls: '', playsinline: '', preload: 'metadata'
});

const mFrame = ensureMediaEl('mFrame', 'iframe', {
    title: 'Video',
    allow: 'accelerometer; encrypted-media; picture-in-picture',
    referrerpolicy: 'strict-origin-when-cross-origin',
    allowfullscreen: ''
});

let modalTab = 'a';
let modalIndex = 0;
let modalImage = 0;
let modalFocus = null;


/* ========================================
   4. PROJECT GRID
======================================== */

// แปลงข้อมูลแต่ละรายการให้เป็นรูปแบบเดียวกัน
function getMedia(item) {

    if (typeof item === 'string') {

        return /\.(mp4|webm|ogv|mov)(\?.*)?$/i.test(item)
            ? { type: 'video', src: item }
            : { type: 'image', src: item };

    }

    if (item.youtube) {

        return {
            type: 'youtube',
            src: item.youtube,
            poster: item.poster || `https://i.ytimg.com/vi/${item.youtube}/hqdefault.jpg`
        };

    }

    if (item.video) {
        return { type: 'video', src: item.video, poster: item.poster };
    }

    return { type: 'image', src: item.image };

}

// ภาพที่ใช้เป็นปกการ์ด
function getCover(item) {

    const m = getMedia(item);

    return m.type === 'image' ? m.src : (m.poster || '');

}

const PERF_COLORS = ['#8a24e6', '#dd9933', '#dd3333', '#2a9d8f', '#3b6fd4'];

// นับจำนวนงานแยกตามโปรแกรม จากแท็บ PROJECTS (a)
function perfData() {

    const list = (typeof PROJECTS !== 'undefined' && PROJECTS.a) || [];
    const map = {};

    list.forEach(p => (p.tools || []).forEach(t => {

        const src = typeof t === 'string' ? t : t.src;
        const name = (typeof t === 'object' && t.name) ||
            src.split('/').pop().replace(/\.[^.]+$/, '');

        map[name] = (map[name] || 0) + 1;

    }));

    const tools = Object.entries(map)
        .map(([name, count]) => ({ name, count }))
        .sort((x, y) => y.count - x.count)
        .slice(0, 5);

    return { total: list.length, tools, list };
    
}



function perfRadar(axes, list, total) {

    const n = axes.length;

    if (n < 3) return '';

    const cx = 210, cy = 170, R = 105;

    const ang = i => (-90 + i * 360 / n) * Math.PI / 180;
    const pt = (i, f) => [cx + Math.cos(ang(i)) * R * f, cy + Math.sin(ang(i)) * R * f];
    const poly = f => axes.map((_, i) => pt(i, f).join(',')).join(' ');

    const vals = axes.map(a => list.filter(p => (p.tags || []).includes(a.key)).length);

    const rings = [.25, .5, .75, 1]
        .map(f => `<polygon class="pf-ring-poly${f === 1 ? ' pf-ring-out' : ''}" points="${poly(f)}"/>`).join('');

    const spokes = axes.map((_, i) => {
        const [x, y] = pt(i, 1);
        return `<line class="pf-spoke" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`;
    }).join('');

    const max = Math.max(...vals, 1);

    const shape = axes.map((_, i) => pt(i, vals[i] / max).join(',')).join(' ');

    const labels = axes.map((a, i) => {

        const [x, y] = pt(i, 1.22);
        const c = Math.cos(ang(i));
        const anchor = c > 0.3 ? 'start' : c < -0.3 ? 'end' : 'middle';

        return `<text x="${x}" y="${y + 5}" text-anchor="${anchor}">${a.label[lang]} (${vals[i]})</text>`;

    }).join('');

    return `<svg viewBox="0 0 420 340" role="img" aria-label="${T[lang].perf_skills}">
        ${rings}${spokes}
        <polygon class="pf-shape" points="${shape}"/>
        ${labels}
    </svg>`;

}let perfToken = 0;

// ไล่ตัวเลขจาก 0 ถึงค่าที่กำหนด
function countUp(el, to, ms) {

    const token = perfToken;
    const t0 = performance.now();

    (function tick(now) {

        if (token !== perfToken) return;   // ถูกวาดใหม่แล้ว ให้หยุด

        const k = Math.min((now - t0) / ms, 1);

        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));

        if (k < 1) requestAnimationFrame(tick);

    })(t0);

}

function renderPerf() {

    perfToken++;   // ยกเลิกแอนิเมชันรอบก่อน

    const d = perfData();
    const L = k => T[lang][k];
    const axes = (typeof PERF_AXES !== 'undefined') ? PERF_AXES : [];
    const total = Math.max(d.total, 1);
    const C = 2 * Math.PI * 40;

    const bars = d.tools.map((t, i) => `
        <div class="pf-row">
            <b>${t.name}</b>
            <div class="pf-track">
                <i class="pf-fill" data-w="${Math.round(t.count / total * 100)}"
                   style="background:${PERF_COLORS[i % PERF_COLORS.length]}"></i>
                <span><em data-count="${t.count}">0</em> ${L('perf_unit')}</span>
            </div>
        </div>`).join('');

    const donuts = d.tools.map((t, i) => {

        const pct = Math.round(t.count / total * 100);

        return `
        <div class="pf-donut">
            <svg viewBox="0 0 100 100">
                <circle class="pf-ring" cx="50" cy="50" r="40"/>
                <circle class="pf-arc" cx="50" cy="50" r="40"
                    stroke="${PERF_COLORS[i % PERF_COLORS.length]}"
                    stroke-dasharray="${C}" stroke-dashoffset="${C}"
                    data-off="${C * (1 - pct / 100)}"
                    transform="rotate(-90 50 50)"/>
                <text x="50" y="56" text-anchor="middle"><tspan data-count="${pct}">0</tspan>%</text>
            </svg>
            <b>${t.name}</b>
        </div>`;

    }).join('');

    $('#perf').innerHTML = `
        <div class="pf-head"><strong data-count="${d.total}">0</strong><span>${L('perf_total')}</span></div>

        <div class="pf-card pf-bars"><h3>${L('perf_tools')}</h3>${bars}</div>

        <div class="pf-card pf-donut-card"><h3>${L('perf_share')}</h3><div class="pf-donuts">${donuts}</div></div>

        <div class="pf-card pf-radar-card" style="background: transparent;">
            <h3>${L('perf_skills')}</h3>
            ${perfRadar(axes, d.list, total)}
        </div>
    `;

    // เริ่มแอนิเมชันหลังวาดเสร็จ
    requestAnimationFrame(() => requestAnimationFrame(() => {

        $$('.pf-fill').forEach(e => { e.style.width = e.dataset.w + '%'; });
        $$('.pf-arc').forEach(e => { e.style.strokeDashoffset = e.dataset.off; });

        const s = $('.pf-shape');

        if (s) s.classList.add('on');

        $$('#perf [data-count]').forEach(e => countUp(e, Number(e.dataset.count), 1000));

    }));

}

// ชื่อโปรแกรมจากรายการ tools (รับได้ทั้งข้อความและ { src, name })
function toolName(t) {

    const src = typeof t === 'string' ? t : t.src;

    return (typeof t === 'object' && t.name) ||
        src.split('/').pop().replace(/\.[^.]+$/, '');

}

// เรียงโปรเจกต์ตามจำนวนงานของโปรแกรมที่ใช้ (คืนค่า { p, i } โดย i คือลำดับเดิมในข้อมูล)
function sortByTool(list) {

    // นับจำนวนโปรเจกต์ต่อโปรแกรม และจดลำดับที่พบครั้งแรก
    const count = {};
    const first = {};

    list.forEach((p, i) => {

        new Set((p.tools || []).map(toolName)).forEach(n => {

            count[n] = (count[n] || 0) + 1;

            if (!(n in first)) first[n] = i;

        });

    });

    // โปรแกรมหลักของแต่ละโปรเจกต์ = โปรแกรมที่ถูกใช้มากที่สุดในงานนั้น
    const mainTool = p => {

        const names = (p.tools || []).map(toolName);

        return names.sort((a, b) =>
            count[b] - count[a] || first[a] - first[b]
        )[0];

    };

    return list
        .map((p, i) => ({ p, i, tool: mainTool(p) }))
        .sort((x, y) => {

            // ไม่มี tools ไว้ท้ายสุด
            if (!x.tool || !y.tool) return !x.tool - !y.tool || x.i - y.i;

            return count[y.tool] - count[x.tool]
                || first[x.tool] - first[y.tool]
                || x.i - y.i;

        });

}

// ชื่อป้ายแท็กตามภาษา (ใช้ชื่อจาก PERF_AXES ถ้าไม่พบให้แสดงรหัสแท็กเดิม)
function tagLabel(key) {

    const axes = (typeof PERF_AXES !== 'undefined') ? PERF_AXES : [];
    const a = axes.find(x => x.key === key);

    return a ? a.label[lang] : key;

}

function renderGrid() {

    const isPerf = tab === 'b';

    $('#grid').hidden = isPerf;
    $('#perf').hidden = !isPerf;
    $('.more').hidden = isPerf;

    if (isPerf) {
        renderPerf();
        return;
    }

    const list = (typeof PROJECTS !== 'undefined' && PROJECTS[tab]) || [];
    const ordered = sortByTool(list);
    const shown = all ? ordered : ordered.slice(0, 6);

    $('#grid').innerHTML = shown.map(({ p, i }) => {

        const cover = getCover(p.images[0]);
        const isVideo = getMedia(p.images[0]).type !== 'image';

        // ไอคอนโปรแกรมที่ใช้ (รับได้ทั้งข้อความและ { src, name })
        const tools = (p.tools || []).map(t =>
            typeof t === 'string' ? { src: t, name: '' } : t
        );

        const tags = p.tags || [];
        
        return `
        <button class="card" type="button" data-index="${i}">

            <div class="ph">

                ${cover ? `<img src="${cover}" alt="" onerror="this.remove()">` : ''}


                ${tools.length || tags.length ? `
                <div class="card-badges">
                    ${tools.length ? `
                    <div class="card-tools">
                        ${tools.map(t => `<img src="${t.src}" alt="${t.name || ''}" title="${t.name || ''}" onerror="this.remove()">`).join('')}
                    </div>` : ''}
                    ${tags.length ? `
                    <div class="card-tags">
                        ${tags.map(k => `<span>${tagLabel(k)}</span>`).join('')}
                    </div>` : ''}
                </div>` : ''}

                ${isVideo ? '<i class="play">▶</i>' : ''}

            </div>

            <p>${p.title[lang]}</p>

        </button>`;

    }).join('');

    $('#moreBtn').hidden = list.length <= 6;
    $('#moreBtn').textContent = T[lang][all ? 'less' : 'more'];

}

// กดการ์ดเพื่อเปิดหน้าต่าง
$('#grid').addEventListener('click', e => {

    const card = e.target.closest('.card');

    if (!card) return;

    openModal(tab, Number(card.dataset.index));

});


/* ========================================
   5. LANGUAGE SWITCHING
======================================== */

function setLang(l) {

    lang = l;

    try {
        localStorage.setItem('lang', l);
    } catch (e) {}

    document.documentElement.lang = l;

    const resumeBtn = $('#resumeBtn');

    if (resumeBtn && RESUME[l]) {
        resumeBtn.href = RESUME[l].file;
        resumeBtn.setAttribute('download', RESUME[l].name);
    }

    $$('[data-i18n]').forEach(e => {

        const v = T[l][e.dataset.i18n];

        if (v) {
            e.textContent = v;
        }

    });

    renderGrid();

    if (!modal.hidden) renderModal();

}

$('#langBtn').onclick = () => {

    setLang(lang === 'en' ? 'th' : 'en');

};


/* ========================================
   6. PROJECT TABS & MORE BUTTON
======================================== */

$('#moreBtn').onclick = () => {

    all = !all;

    renderGrid();

};

$$('.tabs button').forEach(b => {

    b.onclick = () => {

        tab = b.dataset.tab;
        all = false;

        $$('.tabs button').forEach(x => {

            x.classList.toggle('on', x === b);

        });

        renderGrid();

    };

});


/* ========================================
   7. LOADING SCREEN (โหลดจริง)
======================================== */

const LOAD_TIMEOUT = 15000;   // รอนานสุดกี่มิลลิวินาที ก่อนเข้าเว็บทั้งที่ยังไม่ครบ
const MIN_SHOW = 600;         // แสดงหน้าโหลดอย่างน้อยกี่มิลลิวินาที (กันวูบเร็วเกิน)

const loadTasks = [];
let loadedCount = 0;
let loadForced = false;

// เพิ่มงานโหลด 1 รายการ (setup เรียก done() เมื่อโหลดเสร็จหรือผิดพลาด)
function addTask(setup) {

    loadTasks.push(new Promise(resolve => {

        let finished = false;

        const done = () => {
            if (finished) return;
            finished = true;
            loadedCount++;
            resolve();
        };

        setup(done);

    }));

}

// ภาพทุกรูปที่อยู่ในหน้า (ไม่รวมในหน้าต่างโปรเจกต์)
$$('img').forEach(img => {

    if (img.closest('#modal') || !img.getAttribute('src')) return;

    addTask(done => {

        if (img.complete) return done();

        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });

    });

});

// วิดีโอหน้า Home (ตัวแรกรอจนเล่นได้ ตัวอื่นรอข้อมูลเริ่มต้น)
$$('#slides video').forEach((v, i) => {

    addTask(done => {

        const need = i === 0 ? 3 : 1;
        const evt = i === 0 ? 'canplay' : 'loadedmetadata';

        if (v.readyState >= need) return done();

        v.addEventListener(evt, done, { once: true });
        v.addEventListener('error', done, { once: true });
        $$('source', v).forEach(s => s.addEventListener('error', done, { once: true }));

    });

});

// ภาพปกและไอคอนของการ์ดโปรเจกต์ (6 ใบแรก)
((typeof PROJECTS !== 'undefined' && PROJECTS.a) || []).slice(0, 6).forEach(proj => {

    const srcs = [getCover(proj.images[0])];

    (proj.tools || []).forEach(t => srcs.push(typeof t === 'string' ? t : t.src));

    srcs.filter(Boolean).forEach(src => {

        addTask(done => {

            const im = new Image();

            im.onload = im.onerror = done;
            im.src = src;

        });

    });

});

// ภาพพื้นหลังของหน้า (ตรงกับ path ใน CSS)
addTask(done => {

    const im = new Image();

    im.onload = im.onerror = done;
    im.src = '/assets/images/bg.png';

});

// ฟอนต์
addTask(done => {

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(done);
    } else {
        done();
    }

});

// เหตุการณ์ load ของหน้าเว็บ
addTask(done => {

    if (document.readyState === 'complete') return done();

    window.addEventListener('load', done, { once: true });

});

// หมดเวลา ให้เข้าเว็บเลย
setTimeout(() => { loadForced = true; }, LOAD_TIMEOUT);

// เลื่อนแถบโหลดตามจำนวนที่โหลดเสร็จจริง
const loadStart = performance.now();
let loadShown = 0;

function loadStep(now) {

    const total = loadTasks.length;
    const allDone = loadForced || loadedCount >= total;
    const waited = now - loadStart >= MIN_SHOW;

    // โหลดไม่ครบหรือยังไม่ถึงเวลาขั้นต่ำ ให้ค้างไว้ที่ 99%
    const target = allDone && waited
        ? 100
        : Math.min(99, total ? (loadedCount / total) * 100 : 0);

    // ไล่ตัวเลขเข้าหาเป้าหมายแบบนุ่มนวล
    if (loadShown < target) {
        loadShown = Math.min(target, loadShown + Math.max(1.2, (target - loadShown) * 0.1));
    }

    const pct = Math.floor(loadShown);

    $('#barFill').style.width = pct + '%';
    $('#loadTxt').textContent = `– LOADING ${pct}% –`;

    if (loadShown >= 100) {

        setTimeout(() => {
            $('#loader').classList.add('done');
        }, 300);

        return;

    }

    requestAnimationFrame(loadStep);

}

requestAnimationFrame(loadStep);

/* ========================================
   8. HOME SLIDES
======================================== */

// เลือกเฉพาะ Slide ไม่รวม Overlay
const slides = $$('#slides > img:not(.overlay), #slides > video');
const slideButtons = $$('.pv button');

let currentSlide = 0;
let slidesInitialized = false;

function showSlide(index) {

    if (slides.length === 0) return;

    currentSlide = ((index % slides.length) + slides.length) % slides.length;

    slides.forEach((media, i) => {

        const active = i === currentSlide;

        media.classList.toggle('on', active);

        if (media.tagName === 'VIDEO') {

            if (active) {

                media.muted = true;
                media.playsInline = true;
                media.currentTime = 0;

                media.play().catch(error => {
                    console.warn('Video playback error:', error);
                });

            } else {

                media.pause();
                media.currentTime = 0;

            }
        }
    });

    slideButtons.forEach((button, i) => {
        button.classList.toggle('on', i === currentSlide);
    });
}

// เล่น Slide ถัดไปเมื่อวิดีโอจบ
slides.forEach(media => {

    if (media.tagName === 'VIDEO') {

        media.addEventListener('ended', () => {

            if (slides[currentSlide] === media) {
                showSlide(currentSlide + 1);
            }

        });

    }

});

// กดปุ่มเปลี่ยน Slide
slideButtons.forEach(button => {

    button.addEventListener('click', () => {

        const index = Number(button.dataset.i);

        if (Number.isInteger(index) && index >= 0 && index < slides.length) {
            showSlide(index);
        }

    });

});

function initializeSlides() {

    if (slidesInitialized || slides.length === 0) return;

    slidesInitialized = true;

    const firstSlide = slides[0];

    slides.forEach(media => {

        if (media.tagName === 'VIDEO') {

            media.muted = true;
            media.playsInline = true;
            media.preload = 'auto';

        }

    });

    if (firstSlide.tagName === 'VIDEO' && firstSlide.readyState < 2) {

        firstSlide.addEventListener('canplay', () => {
            showSlide(0);
        }, { once: true });

        firstSlide.load();

    } else {

        showSlide(0);

    }

}

if (document.readyState === 'loading') {

    document.addEventListener('DOMContentLoaded', initializeSlides);

} else {

    initializeSlides();

}


/* ========================================
   9. MOBILE NAVIGATION
======================================== */

const burger = $('#burger');
const nav = $('#nav');

burger.onclick = () => {

    burger.setAttribute(
        'aria-expanded',
        nav.classList.toggle('open')
    );

};

$$('#nav a').forEach(a => {

    a.addEventListener('click', () => {

        nav.classList.remove('open');

        burger.setAttribute('aria-expanded', 'false');

    });

});


/* ========================================
   10. SCROLL OBSERVER
======================================== */

const io = new IntersectionObserver(

    es => es.forEach(e => {

        if (e.isIntersecting) {

            $$('#nav a').forEach(a => {

                a.classList.toggle(
                    'on',
                    a.getAttribute('href') === '#' + e.target.id
                );

            });

            $('#top').classList.toggle(
                'light',
                e.target.id !== 'home'
            );

        }

    }),

    {
        rootMargin: '-45% 0px -50% 0px'
    }

);

$$('section').forEach(s => {

    io.observe(s);

});

/* ========================================
   10.5 SECTION REVEAL
======================================== */

document.documentElement.classList.add('reveal-on');

const panes = $$('.pane');

// เข้าหัวข้อ: เมื่อหัวข้อเข้ามาอยู่แถบกลางจอ ให้เล่นแอนิเมชัน
const revealIn = new IntersectionObserver(

    es => es.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('in');
    }),

    { rootMargin: '-85% 0px -85% 0px' }

);

// ออกจากจอจนหมด: รีเซ็ต เพื่อให้เล่นใหม่ในครั้งถัดไป
const revealOut = new IntersectionObserver(

    es => es.forEach(e => {
        if (!e.isIntersecting) e.target.classList.remove('in');
    }),

    { rootMargin: '-8px 0px -8px 0px', threshold: 0 }

);

panes.forEach(s => {
    revealIn.observe(s);
    revealOut.observe(s);
});

/* ========================================
   11. BACKGROUND MUSIC
======================================== */

const a = $('#bgm');
const m = $('#musicBtn');

if (a && m) {

    m.onclick = () => {

        if (a.paused) {

            a.play()
                .then(() => m.setAttribute('aria-pressed', 'true'))
                .catch(() => {});

        } else {

            a.pause();

            m.setAttribute('aria-pressed', 'false');

        }

    };

}


/* ========================================
   12. CONTACT FORM
======================================== */

$('#form').onsubmit = e => {

    e.preventDefault();

    const f = e.target;

    const v = k => f[k].value.trim();

    const msg = $('#formMsg');

    if (!v('name') || !v('email') || !v('msg')) {

        msg.textContent = T[lang].e_req;

        return;

    }

    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('email'))) {

        msg.textContent = T[lang].e_mail;

        return;

    }

    msg.textContent = T[lang].ok;

    // หน้าเขียนจดหมายของ Gmail บนเว็บ (ใส่ผู้รับ หัวข้อ และข้อความไว้ให้)
    const url = 'https://mail.google.com/mail/?view=cm&fs=1'
        + '&to=' + encodeURIComponent(CONTACT_EMAIL)
        + '&su=' + encodeURIComponent('Portfolio: ' + v('name'))
        + '&body=' + encodeURIComponent(v('msg') + '\n\n' + v('name') + '\n' + v('email'));

    // เปิดแท็บใหม่ ถ้าเบราว์เซอร์บล็อกป๊อปอัป ให้เปิดในแท็บเดิมแทน
    // เปิดในแท็บใหม่เท่านั้น
    const link = document.createElement('a');

    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    document.body.appendChild(link);
    link.click();
    link.remove();

};


/* ========================================
   13. FULL PAGE SCROLL (SLIDE)
======================================== */

const pageSections = $$('section');

const SLIDE_DURATION = 900;   // ความเร็วสไลด์ (มิลลิวินาที)
const INERTIA_GAP = 120;      // เมาส์เงียบเกินเวลานี้ ถือเป็นการเลื่อนครั้งใหม่
const INERTIA_MAX = 1000;     // เวลาล็อกสูงสุดหลังสไลด์จบ
const SCROLL_TOLERANCE = 40;  // หัวข้อสูงเกินจอไม่เกินค่านี้ ถือว่าพอดีจอ

let pageIsScrolling = false;
let postSlide = false;
let postSlideTimer = null;
let lastWheelTime = 0;
let slideFrame = null;

const isDesktopScroll = () => window.innerWidth > 720;

const easeInOutCubic = x =>
    x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

function getPageIndex() {

    const mid = window.scrollY + window.innerHeight / 2;

    let idx = 0;

    pageSections.forEach((s, i) => {
        if (s.offsetTop <= mid) idx = i;
    });

    return idx;

}

function canScrollInside(dir) {

    const s = pageSections[getPageIndex()];

    if (dir > 0) {
        return window.scrollY + window.innerHeight <
            s.offsetTop + s.offsetHeight - SCROLL_TOLERANCE;
    }

    return window.scrollY > s.offsetTop + SCROLL_TOLERANCE;

}

function slideTo(targetY, onDone) {

    cancelAnimationFrame(slideFrame);

    const startY = window.scrollY;
    const distance = targetY - startY;

    if (distance === 0) {
        onDone();
        return;
    }

    const startTime = performance.now();

    function step(now) {

        const progress = Math.min((now - startTime) / SLIDE_DURATION, 1);

        window.scrollTo(0, startY + distance * easeInOutCubic(progress));

        if (progress < 1) {
            slideFrame = requestAnimationFrame(step);
        } else {
            onDone();
        }

    }

    slideFrame = requestAnimationFrame(step);

}

function goToPage(index, dir = 1) {

    if (pageIsScrolling) return;
    if (index < 0 || index >= pageSections.length) return;

    const s = pageSections[index];

    const top = dir < 0
        ? Math.max(s.offsetTop, s.offsetTop + s.offsetHeight - window.innerHeight)
        : s.offsetTop;

    pageIsScrolling = true;

    slideTo(top, () => {

        pageIsScrolling = false;

        postSlide = true;

        clearTimeout(postSlideTimer);

        postSlideTimer = setTimeout(() => {
            postSlide = false;
        }, INERTIA_MAX);

    });

}

function inputBlocked(gap) {

    if (postSlide && gap > INERTIA_GAP) {
        postSlide = false;
    }

    return pageIsScrolling || postSlide;

}

// Mouse Wheel
window.addEventListener('wheel', e => {

    if (!modal.hidden) return;   // เปิดหน้าต่างอยู่ ไม่ยุ่ง

    if (e.shiftKey || e.ctrlKey || !isDesktopScroll()) return;

    if (!$('#loader').classList.contains('done')) {
        e.preventDefault();
        return;
    }

    const now = performance.now();
    const gap = now - lastWheelTime;
    lastWheelTime = now;

    const dir = Math.sign(e.deltaY);

    if (!dir) return;

    if (inputBlocked(gap)) {
        e.preventDefault();
        return;
    }

    if (canScrollInside(dir)) return;

    e.preventDefault();

    if (Math.abs(e.deltaY) < 4) return;

    goToPage(getPageIndex() + dir, dir);

}, { passive: false });

// Keyboard (เลื่อนหน้า)
window.addEventListener('keydown', e => {

    if (!modal.hidden) return;   // เปิดหน้าต่างอยู่ ไม่ยุ่ง

    if (!isDesktopScroll()) return;
    if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;

    const down = ['PageDown', 'ArrowDown'].includes(e.key);
    const up = ['PageUp', 'ArrowUp'].includes(e.key);

    if (!down && !up) return;

    const dir = down ? 1 : -1;

    if (pageIsScrolling) {
        e.preventDefault();
        return;
    }

    if (canScrollInside(dir)) return;

    e.preventDefault();

    goToPage(getPageIndex() + dir, dir);

});

// Navigation Menu และปุ่มลิงก์ภายในหน้า
$$('#nav a, .dl a[href^="#"]').forEach(link => {

    link.addEventListener('click', e => {

        const target = $(link.getAttribute('href'));
        const index = pageSections.indexOf(target);

        if (index === -1) return;

        e.preventDefault();

        cancelAnimationFrame(slideFrame);
        pageIsScrolling = false;
        postSlide = false;

        goToPage(index);

    });

});


/* ========================================
   14. PROJECT MODAL (รูป + วิดีโอ)
======================================== */

mImg.addEventListener('load', () => { mImg.style.visibility = 'visible'; });
mImg.addEventListener('error', () => { mImg.style.visibility = 'hidden'; });
mVideo.addEventListener('error', () => {

    // รายงานเฉพาะตอนมีไฟล์จริง (ไม่นับตอนล้างแหล่งที่มา)
    if (mVideo.getAttribute('src')) {
        console.error('Video error code:', mVideo.error && mVideo.error.code, mVideo.currentSrc);
    }

});

// หยุดวิดีโอและล้างแหล่งที่มา
function stopMedia() {

    mVideo.pause();
    mVideo.removeAttribute('src');
    mVideo.removeAttribute('poster');
    mVideo.load();

    mFrame.removeAttribute('src');

}

// รับได้ทั้งรหัสวิดีโอ และลิงก์ YouTube เต็ม ๆ
function ytId(v) {

    const m = String(v).match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);

    return m ? m[1] : String(v).trim();

}

function renderModal() {

    const p = PROJECTS[modalTab][modalIndex];
    const total = p.images.length;
    const media = getMedia(p.images[modalImage]);

    stopMedia();

    mImg.hidden = media.type !== 'image';
    mVideo.hidden = media.type !== 'video';
    mFrame.hidden = media.type !== 'youtube';

    if (media.type === 'image') {

        mImg.style.visibility = 'hidden';
        mImg.src = media.src;

    } else if (media.type === 'video') {

        mVideo.style.visibility = 'visible';
        if (media.poster) mVideo.poster = media.poster;
        mVideo.src = media.src;

    } else {

        const origin = location.protocol.startsWith('http')
            ? '&origin=' + encodeURIComponent(location.origin)
            : '';

        mFrame.src = `https://www.youtube.com/embed/${ytId(media.src)}?rel=0&playsinline=1${origin}`;

    }

    $('#mTitle').textContent = p.title[lang];
    $('#mDesc').textContent = p.desc[lang];
    $('#mInfo').textContent = p.info[lang];

    $('#mPrev').hidden = total < 2;
    $('#mNext').hidden = total < 2;
    $('#mCount').hidden = total < 2;
    $('#mCount').textContent = `${modalImage + 1} / ${total}`;

}

function openModal(tabKey, index) {

    if (!PROJECTS[tabKey] || !PROJECTS[tabKey][index]) return;

    // ย้ายหน้าต่างไปไว้ใต้ body เสมอ
    if (modal.parentElement !== document.body) {
        document.body.appendChild(modal);
    }

    modalTab = tabKey;
    modalIndex = index;
    modalImage = 0;
    modalFocus = document.activeElement;

    renderModal();

    modal.hidden = false;

    document.documentElement.style.overflow = 'hidden';

    $('#mClose').focus();

}

function closeModal() {

    stopMedia();

    modal.hidden = true;

    document.documentElement.style.overflow = '';

    if (modalFocus) modalFocus.focus();

}

function stepImage(dir) {

    const total = PROJECTS[modalTab][modalIndex].images.length;

    if (total < 2) return;

    modalImage = (modalImage + dir + total) % total;

    renderModal();

}

$('#mClose').addEventListener('click', closeModal);
$('#mPrev').addEventListener('click', () => stepImage(-1));
$('#mNext').addEventListener('click', () => stepImage(1));

modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
});

// Esc ปิด, ลูกศรซ้าย-ขวาสลับรูป
window.addEventListener('keydown', e => {

    if (modal.hidden) return;

    if (e.key === 'Escape') closeModal();
    else if (e.key === 'ArrowLeft') { e.preventDefault(); stepImage(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); stepImage(1); }

});


/* ========================================
   15. INITIALIZATION (ต้องอยู่ท้ายสุดของไฟล์)
======================================== */

setLang(lang);