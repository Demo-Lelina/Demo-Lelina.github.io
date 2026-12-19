const PROJECTS = {

    // แท็บ PROJECTS
    a: [
        {
            title: { en: 'Academy Fighter', th: 'อะคาเดมี ไฟเตอร์' },
            desc: {
                en: 'This is a platformer game set in a fierce battle for Grade A, where only one winner can claim the ultimate prize. Each character possesses unique moves and fighting styles, making every battle a distinct experience. Who will rise above the rest and earn Grade A? The outcome depends entirely on your skill.',
                th: 'นี่คือเกมแนว Platformer ที่มีเรื่องราวเกี่ยวกับการต่อสู้อันดุเดือดเพื่อแย่งชิงเกรด A ซึ่งมีเพียงผู้ชนะเพียงคนเดียวเท่านั้นที่จะได้รับรางวัลสูงสุด ตัวละครแต่ละตัวมีท่วงท่าและรูปแบบการต่อสู้ที่เป็นเอกลักษณ์เฉพาะตัว ทำให้ทุกการต่อสู้มีความแตกต่างและท้าทาย แล้วใครจะเป็นผู้ที่ก้าวขึ้นมาเหนือคู่แข่งและคว้าเกรด A ไปครอง? คำตอบทั้งหมดขึ้นอยู่กับฝีมือของคุณ!'
            },
            info: {
                en: 'Role: Developer · Game Programmer, Character Designer, Game Design',
                th: 'บทบาท: นักพัฒนา ·  นักเขียนโปรแกรมเกม, ออกแบบตัวละคร, ออกแบบระบบเกม',
            },
            images: [
                'assets/myprojects/Game1/academy_01.png',
                { youtube: 'https://youtu.be/tNshQ1hzYJQ' },
                'assets/myprojects/Game1/academy_02.png',
                'assets/myprojects/Game1/academy_03.png',
                'assets/myprojects/Game1/academy_04.png',
                'assets/myprojects/Game1/academy_05.png'
                // { video: 'assets/myprojects/Game1/academy_V_01.mp4',             // วิดีโอ + ภาพปก (poster)
                // poster: 'assets/myprojects/Game1/academy_01.png' },
                // { youtube: 'dQw4w9WgXcQ' } 
            ],
            tools: [
                { src: 'assets/images/icons/unity.png',   name: 'Unity' }
            ],
            tags: ['gameplay', 'combat', 'character'],
        },

        {
            title: { en: 'C.L.I.M.B.', th: 'พิชิตเขาไกรลาส' },
            desc: {
                en: 'This is a mountain-climbing game where your goal is to conquer the summit of Mount Kailash. Along the way, you must overcome various obstacles and challenges that stand in your path. Climb to the top and discover what awaits you at the summit!',
                th: 'นี่คือเกมแนวปีนเขาที่มีเป้าหมายให้คุณพิชิตยอดเขาไกรลาส ระหว่างทางคุณจะต้องเผชิญหน้ากับอุปสรรคและความท้าทายต่าง ๆ ที่พร้อมขัดขวางเส้นทางการปีนเขาของคุณ จงปีนขึ้นไปให้ถึงยอดเขา และค้นหาว่ามีสิ่งใดรอคุณอยู่บนจุดสูงสุด!'
            },
            info: {
                en: 'Role: Developer · Game Programmer, Game Design',
                th: 'บทบาท: นักพัฒนา ·  นักเขียนโปรแกรมเกม, ออกแบบระบบเกม'
            },
            images: [
                'assets/myprojects/Game2/climb_01.png',
                { youtube: 'https://youtu.be/doZNWaIbSy8' }, 
                'assets/myprojects/Game2/climb_02.png',
                'assets/myprojects/Game2/climb_03.png'
            ],
            tools: [
                { src: 'assets/images/icons/unity.png',   name: 'Unity' }
            ],
            tags: ['gameplay'],
        },
        
        {
            title: { en: 'Chiikawa & Usagi adventure', th: 'การผจญภัยของชิกาวะและอูซางิ' },
            desc: {
                en: 'A 2-player cooperative platformer game where players must overcome obstacles, dodge hazards, and help each other throughout their journey. Players take on the roles of Chiikawa and Usagi, collecting treats along the way and making their way home to complete the mission.',
                th: 'เกม Platformer ผ่านด่าน ผู้เล่น 2 คน ที่ต้องฝ่าอุปสรรค หลบหลีก และช่วยเหลือซึ่งกันและกัน โดยจะได้รับบทเป็นหนู ชิกาวะ และกระต่ายอุซางิ ที่ต้องเก็บสะสมขนมในพื้น และเดินไปที่บ้านเพื่อสำเร็จภารกิจ'
            },
            info: {
                en: 'Role: Developer · Game Programmer, Game Design',
                th: 'บทบาท: นักพัฒนา ·  นักเขียนโปรแกรมเกม, ออกแบบระบบเกม'
            },
            images: [
                'assets/myprojects/Game3/Chiikawarun_01.png',
                { youtube: 'https://youtu.be/23OHbkaHcU4' },
                'assets/myprojects/Game3/Chiikawarun_04.png',
                'assets/myprojects/Game3/Chiikawarun_03.png',
                'assets/myprojects/Game3/Chiikawarun_02.png'
            ],
            tools: [
                { src: 'assets/images/icons/unity.png',   name: 'Unity' }
            ],
            tags: ['gameplay'],
        },
        
        {
            title: { en: "It's Not Deer", th: 'มันไม่ใช่กวาง' },
            desc: {
                en: 'A survival game set in a mysterious and terrifying jungle. The player finds himself trapped in a forbidden territory inhabited by mysterious tribes. However, escaping is far from easy, as every path is filled with danger. Will this unlucky young man manage to survive and find his way out of the jungle?',
                th: 'เกมเอาชีวิตรอดท่ามกลางป่าดงดิบอันลึกลับและน่าสะพรึงกลัว เมื่อผู้เล่นหลงเข้าไปในเขตต้องห้ามของชนเผ่าลึกลับโดยไม่ตั้งใจ แต่การหาทางออกกลับไม่ใช่เรื่องง่าย เพราะทุกเส้นทางเต็มไปด้วยอันตราย หนุ่มผู้โชคร้ายคนนี้จะสามารถเอาชีวิตรอดและหนีออกจากป่าแห่งนี้ได้หรือไม่?'
            },
            info: {
                en: 'Role: Developer · Game Programmer, Animator/Rigger ',
                th: 'บทบาท: นักพัฒนา ·  นักเขียนโปรแกรมเกม, แอนิเมเตอร์/ริกเกอร์'
            },
            images: [
                'assets/myprojects/Game4/ItsNotDeer_01.jpg',
                'assets/myprojects/Game4/ItsNotDeer_02.png',
                'assets/myprojects/Game4/ItsNotDeer_03.png',
                'assets/myprojects/Game4/ItsNotDeer_04.png',
                'assets/myprojects/Game4/ItsNotDeer_05.png',
                'assets/myprojects/Game4/ItsNotDeer_V_01.gif'  
            ],
            tools: [
                { src: 'assets/images/icons/unity.png',   name: 'Unity' }
            ],
            tags: ['gameplay', 'animation', '3d'],
        },


        {
            title: { en: "F-117", th: 'เอฟ-117' },
            desc: {
                en: 'Designed and created a 3D military aircraft model inspired by the F-117 Nighthawk stealth bomber, focusing on its iconic angular design, aircraft structure, and detailed exterior components.',
                th: 'ออกแบบและสร้างโมเดล 3D ยานพาหนะทางการทหาร โดยได้รับแรงบันดาลใจจากเครื่องบินทิ้งระเบิดล่องหน F-117 Nighthawk เน้นการออกแบบรูปทรงเหลี่ยมอันเป็นเอกลักษณ์ โครงสร้างตัวเครื่อง และรายละเอียดต่าง ๆ ของอากาศยาน'
            },
            info: {
                en: 'Role: Developer · 3D Modeler ',
                th: 'บทบาท: นักพัฒนา ·  สร้างโมเดล 3 มิติ'
            },
            images: [
                'assets/myprojects/Model2/F117_01.png',
                'assets/myprojects/Model2/F117_04.png',
                'assets/myprojects/Model2/F117_02.png',
                'assets/myprojects/Model2/F117_03.png'
            ],
            tools: [
                { src: 'assets/images/icons/blender.png',   name: 'Blender' }
            ],
            tags: ['3d'],
        },

        {
            title: { en: "Roboto", th: 'โรโบโตะ' },
            desc: {
                en: 'Designed and created a 3D robot model inspired by the Gundam series, focusing on its overall appearance, mechanical structure, and detailed components.',
                th: 'ออกแบบและสร้างโมเดลหุ่นยนต์ 3D โดยได้รับแรงบันดาลใจจากซีรีส์ Gundam โดยเน้นการออกแบบรูปลักษณ์ โครงสร้าง และรายละเอียดของชิ้นส่วนหุ่นยนต์'
            },
            info: {
                en: 'Role: Developer · 3D Modeler ',
                th: 'บทบาท: นักพัฒนา ·  สร้างโมเดล 3 มิติ'
            },
            images: [
                'assets/myprojects/Model1/Robot_03.png',
                'assets/myprojects/Model1/Robot_01.png',
                'assets/myprojects/Model1/Robot_02.png',
                'assets/myprojects/Model1/Robot_04.png'
            ],
            tools: [
                { src: 'assets/images/icons/blender.png',   name: 'Blender' }
            ],
            tags: ['3d'],
        },

        {
            title: { en: "The Ultimate", th: 'ท่าไม้ตาย' },
            desc: {
                en: 'Created character skill animations using Visual Effects (VFX) tools to enhance visual effects and bring special abilities to life in-game.',
                th: 'สร้างแอนิเมชันการใช้ทักษะและความสามารถพิเศษของตัวละคร โดยใช้เครื่องมือ Visual Effects (VFX) เพื่อเพิ่มเอฟเฟกต์ภาพและสร้างความโดดเด่นให้กับการแสดงผลของสกิลภายในเกม'
            },
            info: {
                en: 'Role: Developer · VFX Artist ',
                th: 'บทบาท: นักพัฒนา ·  นักออกแบบเทคนิคพิเศษ'
            },
            images: [
                'assets/myprojects/VFX1/vfx_roblox_01.png',
                'assets/myprojects/VFX1/vfx_roblox_V_01.mp4',
                'assets/myprojects/VFX1/vfx_roblox_02.png',
                'assets/myprojects/VFX1/vfx_roblox_03.png'
            ],
            tools: [
                { src: 'assets/images/icons/unity.png',   name: 'Unity' }
            ],
            tags: ['vfx'],
        },

        {
            title: { en: "Border desk", th: 'บอร์เดอร์ เดสก์' },
            desc: {
                en: 'A border control simulation game where players take on the role of an immigration officer. Your job is to inspect documents, screen travelers, and identify suspicious details or irregularities to prevent unauthorized individuals and potential threats from entering the country. Can you spot every red flag and keep the nation safe?',
                th: 'เกมจำลองบทบาทการเป็นเจ้าหน้าที่ตรวจคนเข้าเมือง ผู้เล่นมีหน้าที่ตรวจสอบเอกสาร คัดกรองผู้เดินทาง และสังเกตความผิดปกติหรือพิรุธต่าง ๆ เพื่อป้องกันไม่ให้บุคคลที่มีเจตนาไม่ดีหรือผู้ที่ไม่ได้รับอนุญาตลักลอบเข้าประเทศ คุณจะสามารถตรวจจับทุกความผิดปกติและรักษาความปลอดภัยของประเทศได้หรือไม่?'
            },
            info: {
                en: 'Role: Developer · Solo game development',
                th: 'บทบาท: นักพัฒนา ·  พัฒนาเกมคนเดียว'
            },
            images: [
                'assets/myprojects/Game5/borderdesk_01.png',
                'assets/myprojects/Game5/borderdesk_04.png',
                'assets/myprojects/Game5/borderdesk_02.png',
                'assets/myprojects/Game5/borderdesk_03.png'
            ],
            tools: [
                { src: 'assets/images/icons/python.png',   name: 'Python' }
            ],
            tags: ['gameplay', 'ui'],
        },
        
        {
            title: { en: "Driver", th: 'เรียกรถ' },
            desc: {
                en: 'Designed UX/UI prototypes for the learner section of a driving school application, focusing on intuitive interface design, user-friendly navigation, and an accessible user experience.',
                th: 'ออกแบบ UX/UI Prototype สำหรับแอปพลิเคชันในส่วนของผู้เรียนขับรถ โดยมุ่งเน้นการออกแบบหน้าจอและประสบการณ์การใช้งานให้เข้าใจง่าย สะดวกต่อการใช้งาน และตอบโจทย์ความต้องการของผู้เรียน'
            },
            info: {
                en: 'Role: Developer · UX/UI Designer',
                th: 'บทบาท: นักพัฒนา ·  ออกแบบประสบการณ์และส่วนติดต่อผู้ใช้'
            },
            images: [
                'assets/myprojects/UX_UI1/driver_01.png',
                'assets/myprojects/UX_UI1/driver_04.png',
                'assets/myprojects/UX_UI1/driver_02.png',
                'assets/myprojects/UX_UI1/driver_03.png'
            ],
            tools: [
                { src: 'assets/images/icons/figma.png',   name: 'Figma' }
            ],
            tags: ['ui'],
        },
        
        {
            title: { en: "Sell id Game", th: 'ขายรหัสเกม' },
            desc: {
                en: 'Designed UX/UI prototypes for a gaming account and in-game item marketplace website, focusing on modern interface design, intuitive navigation, and a user-friendly shopping experience.',
                th: 'ออกแบบ UX/UI Prototype สำหรับเว็บไซต์ซื้อขายไอดีและไอเท็มเกม โดยมุ่งเน้นการออกแบบหน้าตาเว็บไซต์ให้ทันสมัย ใช้งานง่าย และจัดวางองค์ประกอบต่าง ๆ ให้ผู้ใช้สามารถเลือกดูสินค้าและเข้าถึงข้อมูลได้อย่างสะดวก'
            },
            info: {
                en: 'Role: Developer · UX/UI Designer',
                th: 'บทบาท: นักพัฒนา ·  ออกแบบประสบการณ์และส่วนติดต่อผู้ใช้'
            },
            images: [
                'assets/myprojects/UX_UI2/sellid_01.png',
                'assets/myprojects/UX_UI2/sellid_02.png',
                'assets/myprojects/UX_UI2/sellid_03.png',
                'assets/myprojects/UX_UI2/sellid_04.png'
            ],
            tools: [
                { src: 'assets/images/icons/figma.png',   name: 'Figma' }
            ],
            tags: ['ui'],
        },
        
        {
            title: { en: "Sell id Game 2", th: 'ขายรหัสเกม 2' },
            desc: {
                en: 'Designed UX/UI prototypes for a gaming account and in-game item marketplace website, focusing on modern interface design, intuitive navigation, and a user-friendly shopping experience.',
                th: 'ออกแบบ UX/UI Prototype สำหรับเว็บไซต์ซื้อขายไอดีและไอเท็มเกม โดยมุ่งเน้นการออกแบบหน้าตาเว็บไซต์ให้ทันสมัย ใช้งานง่าย และจัดวางองค์ประกอบต่าง ๆ ให้ผู้ใช้สามารถเลือกดูสินค้าและเข้าถึงข้อมูลได้อย่างสะดวก'
            },
            info: {
                en: 'Role: Developer · UX/UI Designer',
                th: 'บทบาท: นักพัฒนา ·  ออกแบบประสบการณ์และส่วนติดต่อผู้ใช้'
            },
            images: [
                'assets/myprojects/UX_UI3/sellid2_01.png',
                'assets/myprojects/UX_UI3/sellid2_02.png',
                'assets/myprojects/UX_UI3/sellid2_03.png'
            ],
            tools: [
                { src: 'assets/images/icons/mobirise.png',   name: 'Mobirise' }
            ],
            tags: ['ui'],
        },
        
    ],

    // แท็บ EVENTS
    b: [
        {
            title: { en: 'Design One', th: 'งานออกแบบที่ 1' },
            desc: {
                en: 'Duis aute irure dolor in reprehenderit.',
                th: 'Duis aute irure dolor in reprehenderit.'
            },
            info: {
                en: 'Role: Designer · Illustrator',
                th: 'บทบาท: นักออกแบบ · Illustrator'
            },
            images: [
                'assets/images/projects/design-1/1.jpg'
            ]
        }
    ]

};
const PERF_AXES = [
    { key: 'gameplay',  label: { en: 'Gameplay',  th: 'ระบบเกม' } },
    { key: 'combat',    label: { en: 'Combat',    th: 'ระบบต่อสู้' } },
    { key: 'character', label: { en: 'Character', th: 'ตัวละคร' } },
    { key: '3d',        label: { en: '3D Model',  th: 'โมเดล 3D' } },
    { key: 'animation', label: { en: 'Animation', th: 'แอนิเมชัน' } },
    { key: 'ui',        label: { en: 'UI',        th: 'ส่วนติดต่อผู้ใช้' } },
    { key: 'vfx',        label: { en: 'VFX',        th: 'เทคนิคพิเศษ' } }
];