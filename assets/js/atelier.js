/* ==========================================================================
   ВСЕМ ДОМ — Atelier Editorial Enhancement
   Adds quiet "01 / 09" numbering and validates Step 9 (Name + Surname).
   Spec sheet removed per owner request.
   ========================================================================== */
(function () {
    var total = 9;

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
        updateStepBadges();
        wireNameStep();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
