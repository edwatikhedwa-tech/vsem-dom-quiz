/* ==========================================================================
   ВСЕМ ДОМ — Atelier Editorial Enhancement
   Two-screen architecture:
   - Landing view: pure 100vh hero with zero scroll and nothing underneath.
   - Quiz view: hero hidden, clean topbar ("ВСЕМ ДОМ" + "← На главную"),
     steps "01 / 09" … "09 / 09" (Name + Surname), final thank-you screen.
   ========================================================================== */
(function () {
    var total = 9;

    function openQuiz() {
        document.body.classList.add('at-quiz-open');
        window.scrollTo(0, 0);
    }

    function closeQuiz() {
        document.body.classList.remove('at-quiz-open');
        window.scrollTo(0, 0);
    }

    function ensureQuizTopbar() {
        var section = document.querySelector('.calc-price > .wrapper');
        if (!section || document.querySelector('.at-quiz-topbar')) return;

        var bar = document.createElement('div');
        bar.className = 'at-quiz-topbar';
        bar.innerHTML =
            '<a class="at-quiz-topbar__brand" href="#top" id="at-brand-home">Всем дом</a>' +
            '<button type="button" class="at-quiz-topbar__back" id="at-btn-home">← На главную</button>';
        section.insertBefore(bar, section.firstChild);

        document.getElementById('at-brand-home').addEventListener('click', function (e) {
            e.preventDefault();
            closeQuiz();
        });
        document.getElementById('at-btn-home').addEventListener('click', closeQuiz);
    }

    function wireHeroStartButton() {
        var triggers = document.querySelectorAll('.first__btn, .first__content a, .first__content button');
        triggers.forEach(function (el) {
            el.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                openQuiz();
            }, true);
        });
    }

    function updateStepBadges() {
        for (var i = 1; i <= total; i++) {
            var q = document.querySelector('.quiz-question[data-question-id="' + i + '"] .question-title span');
            if (q && !q.dataset.atFormatted) {
                var num = i < 10 ? '0' + i : String(i);
                q.textContent = num + ' / 0' + total;
                q.dataset.atFormatted = '1';
            }
        }
    }

    function wireNameStep() {
        var first = document.getElementById('vd-first-name');
        var last = document.getElementById('vd-last-name');
        var btn = document.getElementById('q9-next-btn');
        if (!first || !last || !btn) return;

        function sync() {
            var ok = first.value.trim().length > 0 && last.value.trim().length > 0;
            if (ok) {
                btn.classList.remove('disabled');
                if (btn.parentElement) btn.parentElement.classList.remove('active');
            } else {
                btn.classList.add('disabled');
                if (btn.parentElement) btn.parentElement.classList.add('active');
            }
        }
        first.addEventListener('input', sync);
        last.addEventListener('input', sync);
        sync();
    }

    function init() {
        ensureQuizTopbar();
        wireHeroStartButton();
        updateStepBadges();
        wireNameStep();
        if (window.location.hash === '#quiz') openQuiz();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
