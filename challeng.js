// Teacher License Assistant
// JavaScript Code

const questions = [
    {
        question: "ما الهدف الأساسي من التخطيط للتدريس؟",
        options: [
            "إنهاء المنهج بسرعة",
            "تنظيم عملية التعليم وتحقيق الأهداف",
            "زيادة الواجبات المنزلية",
            "تقليل مشاركة الطلاب"
        ],
        answer: 1,
        topic: "التخطيط للتدريس"
    },
    {
        question: "ما المقصود بالتقويم التكويني؟",
        options: [
            "تقويم الطالب في نهاية العام فقط",
            "متابعة تعلم الطلاب أثناء التدريس",
            "تحديد ترتيب الطلاب",
            "إلغاء الاختبارات"
        ],
        answer: 1,
        topic: "التقويم"
    },
    {
        question: "كيف يتعامل المعلم مع الفروق الفردية بين الطلاب؟",
        options: [
            "استخدام طريقة تدريس واحدة للجميع",
            "تجاهل اختلاف مستويات الطلاب",
            "تنويع استراتيجيات التدريس",
            "التركيز على الطلاب المتفوقين فقط"
        ],
        answer: 2,
        topic: "الفروق الفردية"
    },
    {
        question: "ما أفضل طريقة للتعامل مع طالب يواجه صعوبة في الفهم؟",
        options: [
            "تجاهل الطالب",
            "تقديم شرح إضافي بطرق مختلفة",
            "معاقبته",
            "منعه من المشاركة"
        ],
        answer: 1,
        topic: "الفروق الفردية"
    },
    {
        question: "أي مما يلي يساعد على إدارة الصف بفاعلية؟",
        options: [
            "عدم وضع قواعد للصف",
            "استخدام العقاب دائمًا",
            "وضع قواعد واضحة وتعزيز السلوك الإيجابي",
            "تجاهل سلوك الطلاب"
        ],
        answer: 2,
        topic: "إدارة الصف"
    },
    {
        question: "متى يستخدم التقويم التشخيصي؟",
        options: [
            "قبل بدء التعلم لمعرفة مستوى الطلاب",
            "بعد التخرج",
            "في نهاية العام فقط",
            "بعد إغلاق المدرسة"
        ],
        answer: 0,
        topic: "التقويم"
    },
    {
        question: "ما دور التغذية الراجعة في العملية التعليمية؟",
        options: [
            "زيادة صعوبة التعلم",
            "توضيح جوانب القوة والتحسين",
            "تقليل دافعية الطلاب",
            "إلغاء دور المعلم"
        ],
        answer: 1,
        topic: "التقويم"
    },
    {
        question: "أي استراتيجية تشجع الطلاب على التفكير الناقد؟",
        options: [
            "الحفظ دون فهم",
            "النسخ من الكتاب",
            "طرح أسئلة تتطلب التحليل والاستنتاج",
            "منع النقاش"
        ],
        answer: 2,
        topic: "استراتيجيات التدريس"
    },
    {
        question: "كيف يمكن زيادة مشاركة الطلاب في الصف؟",
        options: [
            "الاعتماد على المحاضرة فقط",
            "استخدام التعلم التعاوني والمناقشة",
            "منع الأسئلة",
            "تجاهل آراء الطلاب"
        ],
        answer: 1,
        topic: "استراتيجيات التدريس"
    },
    {
        question: "ما الهدف من تحديد الأهداف التعليمية؟",
        options: [
            "تحديد ما يتوقع من الطالب تعلمه",
            "زيادة وقت الحصة",
            "تقليل الأنشطة",
            "إلغاء التقويم"
        ],
        answer: 0,
        topic: "التخطيط للتدريس"
    }
];

// Teacher information
let teacher = {};
let currentQuestion = 0;
let userAnswers = [];

// Get specialty name
function getSpecialtyName(value) {
    const specialties = {
        math: "الرياضيات",
        science: "العلوم",
        arabic: "اللغة العربية",
        english: "اللغة الإنجليزية",
        computer: "الحاسب الآلي",
        islamic: "الدراسات الإسلامية"
    };

    return specialties[value] || value;
}

// Start test
document.getElementById("teacherForm").addEventListener("submit", function(event) {

    event.preventDefault();

    teacher.name = document.getElementById("teacherName").value;
    teacher.specialty = document.getElementById("specialty").value;
    teacher.experience = document.getElementById("experience").value;

    currentQuestion = 0;
    userAnswers = [];

    showQuestion();
});

// Display question
function showQuestion() {

    const main = document.querySelector("main");

    const q = questions[currentQuestion];

    let optionsHTML = "";

    q.options.forEach((option, index) => {

        optionsHTML += `
            <label class="answer-option">
                <input type="radio" name="answer" value="${index}">
                ${option}
            </label>
        `;

    });

    main.innerHTML = `
        <section class="welcome">

            <h2>مرحباً ${teacher.name}</h2>

            <p>التخصص: ${getSpecialtyName(teacher.specialty)}</p>

            <p>السؤال ${currentQuestion + 1} من ${questions.length}</p>

            <div class="progress">
                <div class="progress-fill"
                style="width:${((currentQuestion + 1) / questions.length) * 100}%">
                </div>
            </div>

            <h3>${q.question}</h3>

            <div class="answers">
                ${optionsHTML}
            </div>

            <p id="errorMessage"></p>

            <button onclick="nextQuestion()">
                ${currentQuestion === questions.length - 1
                ? "إنهاء الاختبار"
                : "السؤال التالي"}
            </button>

        </section>
    `;
}

// Move to next question
function nextQuestion() {

    const selected = document.querySelector(
        'input[name="answer"]:checked'
    );

    if (!selected) {
        document.getElementById("errorMessage").textContent =
            "يرجى اختيار إجابة قبل المتابعة";
        return;
    }

    userAnswers.push(Number(selected.value));

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;
        showQuestion();

    } else {

        showResults();

    }
}

// Calculate results
function showResults() {

    let score = 0;
    let weaknesses = {};

    questions.forEach((q, index) => {

        if (userAnswers[index] === q.answer) {

            score++;

        } else {

            weaknesses[q.topic] = (weaknesses[q.topic] || 0) + 1;

        }

    });

    const percentage = (score / questions.length) * 100;

    showReport(score, percentage, weaknesses);
}

// Generate advice
function getAdvice(topic) {

    const advice = {
        "التخطيط للتدريس":
        "راجِع صياغة الأهداف التعليمية، وتدرّب على إعداد خطط دروس مرتبطة بالأهداف.",

        "التقويم":
        "راجع أنواع التقويم ومتى يستخدم كل نوع، وتدرّب على أساليب قياس تعلم الطلاب.",

        "الفروق الفردية":
        "تعرّف على استراتيجيات التعليم المتمايز وطرق مراعاة اختلاف قدرات الطلاب.",

        "إدارة الصف":
        "راجع استراتيجيات إدارة الصف وتعزيز السلوك الإيجابي.",

        "استراتيجيات التدريس":
        "تدرّب على استراتيجيات التعلم النشط والتعلم التعاوني والتفكير الناقد."
    };

    return advice[topic];
}

// Display final report
function showReport(score, percentage, weaknesses) {

    const main = document.querySelector("main");

    let weaknessHTML = "";

    for (let topic in weaknesses) {

        weaknessHTML += `
            <div class="weakness-card">

                <h4>${topic}</h4>

                <p>عدد الإجابات الخاطئة: ${weaknesses[topic]}</p>

                <p>${getAdvice(topic)}</p>

            </div>
        `;

    }

    if (Object.keys(weaknesses).length === 0) {

        weaknessHTML = `
            <p>ممتاز! لم تسجل أي إجابة خاطئة في هذا الاختبار.</p>
        `;

    }

    let level = "";

    if (percentage >= 80) {
        level = "مستوى جيد جداً";
    } else if (percentage >= 60) {
        level = "مستوى متوسط ويحتاج إلى تطوير";
    } else {
        level = "يحتاج إلى مزيد من المراجعة والتدريب";
    }

    main.innerHTML = `

        <section class="welcome result-section">

            <h2>تقرير نتائج الاختبار</h2>

            <h3>المعلم: ${teacher.name}</h3>

            <p>التخصص: ${getSpecialtyName(teacher.specialty)}</p>

            <div class="result-score">

                <h1>${score} / 10</h1>

                <h3>${percentage}%</h3>

                <p>${level}</p>

            </div>

            <h3>تحليل نقاط الضعف</h3>

            ${weaknessHTML}

            <button onclick="location.reload()">
                إعادة الاختبار
            </button>

        </section>

    `;

}