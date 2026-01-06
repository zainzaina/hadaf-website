// ========== البيانات الأساسية ==========

// التخصصات المعتمدة (10 تخصصات)
const specializations = {
    'الطب': {
        name: 'الطب',
        emoji: '🏥',
        description: 'تشخيص وعلاج المرضى والعمل في بيئات صحية متقدمة',
        skills: ['تفكير تحليلي دقيق', 'صبر وأناة', 'مسؤولية عالية', 'مهارات تواصل', 'تعلم مستمر'],
        advantages: ['طلب دائم في سوق العمل', 'دخل مرتفع على المدى الطويل', 'احترام مجتمعي عالي', 'فرص عمل بالخارج'],
        disadvantages: ['دراسة طويلة جداً (6 سنوات+)', 'ضغط نفسي ومسؤولية عالية جداً', 'ساعات عمل طويلة', 'دوام نهاري وليلي'],
        fitFor: 'طلاب يتحملون الضغط بشكل ممتاز، لديهم حس إنساني عالي، ومستعدون للدراسة المكثفة',
        futureCareer: 'طبيب عام، متخصص، باحث طبي، استشاري',
        difficulty: 'عالي جداً',
        duration: '6 سنوات'
    },
    'التمريض': {
        name: 'التمريض',
        emoji: '👨‍⚕️',
        description: 'رعاية المرضى والمساعدة الطبية المباشرة',
        skills: ['عطف ورحمة', 'دقة في الملاحظة', 'قوة بدنية', 'صبر مع المرضى', 'اهتمام بالتفاصيل'],
        advantages: ['دراسة أقصر من الطب', 'فرص عمل متنوعة', 'دخل جيد', 'فرص عمل بالخارج'],
        disadvantages: ['ضغط نفسي متوسط لعالي', 'دوام نهاري وليلي', 'عمل بدني شاق', 'تعامل يومي مع الألم والمعاناة'],
        fitFor: 'طلاب يحبون مساعدة الآخرين، يتحملون الضغط المتوسط، لديهم عطف عالي',
        futureCareer: 'ممرض عام، متخصص في وحدة، ممرض إداري',
        difficulty: 'متوسط',
        duration: '4 سنوات'
    },
    'هندسة البرمجيات': {
        name: 'هندسة البرمجيات',
        emoji: '💻',
        description: 'تصميم وتطوير وصيانة الأنظمة والتطبيقات البرمجية',
        skills: ['تفكير منطقي قوي', 'صبر في حل المشاكل', 'تعلم مستمر', 'عمل جماعي', 'إبداع تقني'],
        advantages: ['فرص عمل عالمية', 'إمكانية العمل عن بُعد', 'رواتب ممتازة', 'مرونة عالية في العمل', 'تطور سريع في المجال'],
        disadvantages: ['ضغط مشاريع عالي أحياناً', 'جلوس طويل أمام الكمبيوتر', 'تغيّر سريع في التقنيات يتطلب تعلم مستمر', 'قد تواجه مشاكل تقنية معقدة'],
        fitFor: 'طلاب يحبون حل المشاكل، مرتاحون مع التكنولوجيا، لديهم شغف بالبرمجة',
        futureCareer: 'مبرمج، مهندس برمجيات، معماري نظم، قائد فريق تطوير',
        difficulty: 'عالي',
        duration: '4 سنوات'
    },
    'الأمن السيبراني': {
        name: 'الأمن السيبراني',
        emoji: '🔐',
        description: 'حماية الأنظمة والبيانات من الهجمات والتهديدات الرقمية',
        skills: ['تفكير تحليلي متقدم', 'حذر ودقة', 'معرفة تقنية عميقة', 'سرعة بديهة', 'تعاون فريقي'],
        advantages: ['طلب سوق عمل عالي جداً', 'رواتب ممتازة جداً', 'مجال متطور ومهم', 'فرص عمل متعددة'],
        disadvantages: ['دراسة متقدمة وصعبة', 'ضغط عمل عالي جداً', 'مسؤولية كبيرة على الأمان', 'قد تحتاج دورات إضافية متخصصة'],
        fitFor: 'طلاب يحبون التحديات، لديهم عقل استقصائي، يتحملون الضغط العالي',
        futureCareer: 'محلل أمن، مهندس أمن سيبراني، خبير اختراق أخلاقي',
        difficulty: 'عالي جداً',
        duration: '4 سنوات'
    },
    'الذكاء الاصطناعي': {
        name: 'الذكاء الاصطناعي',
        emoji: '🤖',
        description: 'تطوير أنظمة ذكية تحاكي الذكاء البشري',
        skills: ['رياضيات متقدمة', 'برمجة قوية', 'تفكير منطقي عميق', 'إبداع في الحلول', 'تعلم ذاتي'],
        advantages: ['مجال مستقبلي واعد جداً', 'رواتب عالية جداً', 'فرص عمل عالمية', 'مجال متطور بسرعة'],
        disadvantages: ['دراسة معقدة وصعبة جداً', 'تتطلب رياضيات ثقيلة', 'سوق عمل تنافسي', 'تعلم مستمر إلزامي'],
        fitFor: 'طلاب متفوقون في الرياضيات والبرمجة، لديهم شغف بالتكنولوجيا الحديثة',
        futureCareer: 'مهندس ذكاء اصطناعي، باحث في ML، متخصص بيانات',
        difficulty: 'عالي جداً',
        duration: '4 سنوات'
    },
    'التصميم الجرافيكي': {
        name: 'التصميم الجرافيكي',
        emoji: '🎨',
        description: 'تصميم محتوى بصري جذاب وفعال للعلامات التجارية',
        skills: ['إبداع فني عالي', 'عين فنية دقيقة', 'مهارات حاسوب', 'اهتمام بالتفاصيل', 'تواصل بصري'],
        advantages: ['حرية إبداعية عالية', 'إمكانية العمل الحر', 'دخل جيد خاصة بالعمل الحر', 'تطبيقات واسعة'],
        disadvantages: ['تنافس شديد في المجال', 'دخل متغير', 'ساعات عمل غير منتظمة', 'ضغط من العملاء'],
        fitFor: 'طلاب لديهم موهبة فنية، مهتمون بالتكنولوجيا، لديهم خيال واسع',
        futureCareer: 'مصمم جرافيك، مصمم واجهات، فنان رقمي، صاحب استوديو',
        difficulty: 'متوسط',
        duration: '3 سنوات'
    },
    'الإعلام الرقمي': {
        name: 'الإعلام الرقمي',
        emoji: '📱',
        description: 'إنشاء محتوى إعلامي للمنصات الرقمية والاجتماعية',
        skills: ['مهارات كتابة', 'قدرة على القصص', 'فهم وسائط اجتماعية', 'تحليل محتوى', 'إبداع تسويقي'],
        advantages: ['وظائف متعددة في الشركات', 'إمكانية العمل الحر', 'مجال ينمو بسرعة', 'فرص عمل بالخارج'],
        disadvantages: ['منافسة عالية', 'دخل قد يكون متغيراً', 'ضغط لتحديث المحتوى', 'قد يحتاج شهادات إضافية'],
        fitFor: 'طلاب لديهم موهبة الكتابة، مهتمون بالتكنولوجيا، لديهم فهم للجماهير',
        futureCareer: 'محرر رقمي، منتج محتوى، متخصص وسائط اجتماعية',
        difficulty: 'متوسط',
        duration: '3 سنوات'
    },
    'الهندسة المدنية': {
        name: 'الهندسة المدنية',
        emoji: '🏗️',
        description: 'تصميم وبناء البنية التحتية والمشاريع الضخمة',
        skills: ['تفكير هندسي قوي', 'دقة في الحسابات', 'رسم تقني', 'إدارة مشاريع', 'عمل ميداني'],
        advantages: ['طلب دائم على المشاريع', 'رواتب جيدة', 'استقرار وظيفي', 'فرص عمل بالخارج'],
        disadvantages: ['دراسة صعبة فيها رياضيات ثقيلة', 'عمل بدني في الميدان', 'تعرض للعوامل الجوية', 'ساعات عمل طويلة'],
        fitFor: 'طلاب متفوقون في الرياضيات والفيزياء، لديهم حب للعمل الميداني',
        futureCareer: 'مهندس موقع، مهندس تصميم، مشرف مشاريع',
        difficulty: 'عالي',
        duration: '5 سنوات'
    },
    'التعليم': {
        name: 'التعليم',
        emoji: '📚',
        description: 'نقل العلم والمعرفة للطلاب وتطوير قدراتهم',
        skills: ['مهارات تدريس عالية', 'صبر وأناة', 'فهم علم النفس التربوي', 'تواصل واضح', 'تنظيم مستمر'],
        advantages: ['استقرار وظيفي عالي', 'إجازات منتظمة', 'مزايا حكومية', 'تأثير اجتماعي إيجابي'],
        disadvantages: ['رواتب متواضعة', 'ضغط نفسي من الطلاب والإدارة', 'أعباء إدارية ثقيلة', 'وقت تحضير كبير'],
        fitFor: 'طلاب يحبون نقل العلم، لديهم صبر عالي، يريدون تأثيراً اجتماعياً',
        futureCareer: 'معلم، معلم متخصص، موجه تربوي',
        difficulty: 'متوسط',
        duration: '4 سنوات'
    },
    'إدارة الأعمال': {
        name: 'إدارة الأعمال',
        emoji: '💼',
        description: 'إدارة الموارد والعمليات والأشخاص في المنظمات',
        skills: ['قيادة', 'اتخاذ قرار', 'تحليل بيانات', 'إدارة وقت', 'تواصل فعال'],
        advantages: ['فرص عمل متعددة', 'إمكانية ريادة أعمال', 'رواتب جيدة إلى ممتازة', 'مرونة في الخيارات'],
        disadvantages: ['ضغط عمل عالي', 'مسؤولية كبيرة', 'قد تحتاج شهادات إضافية', 'منافسة في الترقيات'],
        fitFor: 'طلاب لديهم مهارات قيادية، يحبون اتخاذ القرارات، لديهم رؤية استراتيجية',
        futureCareer: 'مدير مشروع، مدير عام، مستشار أعمال',
        difficulty: 'متوسط',
        duration: '4 سنوات'
    }
};

// ========== دوال المساعدة ==========

function updateNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(currentPage)) {
            link.classList.add('active');
        }
    });
}

function toggleHamburger() {
    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');
    if (!navLinks) return;

    navLinks.classList.toggle('active');
    if (hamburger) hamburger.classList.toggle('active');
}

// دالة debounce لتحسين الأداء
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// دالة للحصول على التخصصات مرتبة حسب الدرجة
function getSpecializationsByScore(scores, limit = null) {
    const sorted = Object.keys(scores)
        .map(spec => ({
            name: spec,
            score: scores[spec],
            percentage: calculatePercentage(spec, scores)
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
    
    return sorted;
}

// دالة التحقق من صحة البريد الإلكتروني
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// دالة حساب النسبة المئوية (نسخة في main.js)
function calculatePercentage(spec, scoresObj = {}) {
    const maxScore = 20 * 4; // 20 سؤال بأقصى 4 نقاط
    const score = scoresObj[spec] || 0;
    const percentage = Math.round((score / maxScore) * 100);
    return Math.min(100, Math.max(0, percentage));
}

// ========== التحليلات ==========

function logPageView(page) {
    logEvent('page_view', { page: page });
}

function logEvent(eventName, eventData = {}) {
    const analytics = JSON.parse(localStorage.getItem('analytics') || '{}');
    if (!analytics.events) analytics.events = [];
    
    analytics.events.push({
        name: eventName,
        timestamp: new Date().toISOString(),
        data: eventData
    });
    
    // احتفظ بآخر 100 حدث فقط
    if (analytics.events.length > 100) {
        analytics.events = analytics.events.slice(-100);
    }
    
    localStorage.setItem('analytics', JSON.stringify(analytics));
}

// ========== تهيئة عند تحميل الصفحة ==========

document.addEventListener('DOMContentLoaded', () => {
    updateNavigation();
    logPageView(window.location.pathname);

    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');

    if (navLinks) {
        navLinks.addEventListener('click', (e) => {
            if (e.target && e.target.matches('a')) {
                navLinks.classList.remove('active');
                if (hamburger) hamburger.classList.remove('active');
            }
        });
    }

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion) {
        const targets = Array.from(document.querySelectorAll(
            '.page-content, .info-card, .item-card, .story-card, .result-card, .contact-form, .question-container, #specializationDetails, .spec-card'
        ));

        targets.forEach(el => el.classList.add('reveal'));

        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { root: null, threshold: 0.14, rootMargin: '0px 0px -10% 0px' });

        targets.forEach(el => io.observe(el));
    }
});

// تحديث الملاحة عند تغيير الروابط
document.addEventListener('click', (e) => {
    if (e.target.matches('a')) {
        setTimeout(updateNavigation, 100);
    }
});
