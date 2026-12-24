/* ==========================================================================
   ВСЕМ ДОМ — Atelier Editorial Enhancement
   Adds quiet "01 / 08" numbering and renders a clean project specification
   list on the final thank-you screen without altering any quiz logic.
   ========================================================================== */
(function () {
    var LABELS = {
        '1': 'Стиль кухни',
        '2': 'Планировка',
        '3': 'Материал фасадов',
        '4': 'Высота модуля',
        '5': 'Столешница',
        '6': 'Стеновая панель',
        '7': 'Фурнитура',
        '8': 'Техника'
    };

    var total = 8;

    function updateStepBadges() {
        Object.keys(LABELS).forEach(function (id) {
            var q = document.querySelector('.quiz-question[data-question-id="' + id + '"] .question-title span');
            if (q && !q.dataset.atFormatted) {
                var num = id.length === 1 ? '0' + id : id;
                q.textContent = num + ' / 0' + total;
                q.dataset.atFormatted = '1';
            }
        });
    }

    function buildSpecSheet() {
        var thanks = document.querySelector('.quiz-question[data-question-id="9"] .vsem-dom-thanks');
        if (!thanks) return;

        var rows = [];
        for (var i = 1; i <= 7; i++) {
            var checked = document.querySelector('.quiz-question[data-question-id="' + i + '"] .answers-item.checked input');
            var val = checked ? checked.value.trim() : '';
            if (val) rows.push({ key: LABELS[String(i)], val: val });
        }
        var q8 = Array.from(document.querySelectorAll('#q8-v1-inputs input:checked')).map(function (el) {
            return el.value.trim();
        }).filter(Boolean);
        if (q8.length) rows.push({ key: LABELS['8'], val: q8.join(', ') });

        var old = thanks.querySelector('.at-spec');
        if (old) old.remove();
        if (!rows.length) return;

        var wrap = document.createElement('div');
        wrap.className = 'at-spec';
        var html = '<div class="at-spec__head">Ваш выбранный проект</div>';
        rows.forEach(function (r) {
            html += '<div class="at-spec__row"><span class="at-spec__key">' + r.key + '</span><span class="at-spec__val">' + r.val + '</span></div>';
        });
        wrap.innerHTML = html;
        thanks.appendChild(wrap);
    }

    document.addEventListener('DOMContentLoaded', function () {
        updateStepBadges();
        var obs = new MutationObserver(function () {
            var q9 = document.querySelector('.quiz-question[data-question-id="9"].active');
            if (q9) buildSpecSheet();
        });
        var form = document.getElementById('quiz');
        if (form) obs.observe(form, { subtree: true, attributes: true, attributeFilter: ['class'] });
    });

    updateStepBadges();
})();
