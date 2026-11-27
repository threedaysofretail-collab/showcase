(function () {
    'use strict';

    document.documentElement.classList.add('js');
    var config = window.ARMYTEK_CONFIG;
    if (!config || !config.company) return;
    var company = config.company;

    document.querySelectorAll('[data-company]').forEach(function (node) {
        var key = node.getAttribute('data-company');
        if (Object.prototype.hasOwnProperty.call(company, key)) node.textContent = company[key];
    });
    document.querySelectorAll('[data-email]').forEach(function (node) {
        node.href = 'mailto:' + company.email;
    });
    document.querySelectorAll('[data-year]').forEach(function (node) {
        node.textContent = new Date().getFullYear();
    });

    var toggle = document.querySelector('.menu-toggle');
    var nav = document.getElementById('site-navigation');
    function closeMenu() {
        if (!toggle || !nav) return;
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
    }
    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            var expanded = toggle.getAttribute('aria-expanded') !== 'true';
            toggle.setAttribute('aria-expanded', String(expanded));
            nav.classList.toggle('is-open', expanded);
        });
        nav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });
    }
    document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape') return;
        var wasOpen = toggle && toggle.getAttribute('aria-expanded') === 'true';
        closeMenu();
        document.querySelectorAll('.catalogue-menu[open]').forEach(function (node) {
            node.open = false;
            node.querySelector('summary').focus();
        });
        if (wasOpen) toggle.focus();
    });
    document.addEventListener('click', function (event) {
        document.querySelectorAll('.catalogue-menu[open]').forEach(function (node) {
            if (!node.contains(event.target)) node.open = false;
        });
    });
    if (window.matchMedia) {
        var desktop = window.matchMedia('(min-width: 901px)');
        var resetMenu = function () { if (desktop.matches) closeMenu(); };
        if (desktop.addEventListener) desktop.addEventListener('change', resetMenu);
    }

    function requestDescriptionImage(image) {
        var slide = image.closest('.model-slide');
        if (!slide || slide.hidden || image.hasAttribute('src')) return;
        image.closest('.description-slide').setAttribute('data-description-state', 'loading');
        image.src = image.getAttribute('data-description-src');
        if (descriptionObserver) descriptionObserver.unobserve(image.closest('.description-slide'));
    }
    var descriptionObserver = window.IntersectionObserver ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) requestDescriptionImage(entry.target.querySelector('[data-description-src]'));
        });
    }, { rootMargin: '200px 0px' }) : null;

    function prepareDescription(slide) {
        slide.querySelectorAll('[data-description-src]').forEach(function (image) {
            if (!image.hasAttribute('data-description-ready')) {
                image.setAttribute('data-description-ready', 'true');
                image.addEventListener('load', function () {
                    var figure = image.closest('.description-slide');
                    figure.setAttribute('data-description-state', 'loaded');
                    image.closest('.description-slide__image-link').removeAttribute('tabindex');
                    figure.querySelector('.description-slide__status').hidden = true;
                }, { once: true });
                image.addEventListener('error', function () {
                    var figure = image.closest('.description-slide');
                    figure.setAttribute('data-description-state', 'error');
                    image.hidden = true;
                    figure.querySelector('.description-slide__status').hidden = true;
                    figure.querySelector('.description-slide__fallback').hidden = false;
                }, { once: true });
                if (descriptionObserver) descriptionObserver.observe(image.closest('.description-slide'));
            }
            if (!descriptionObserver) requestDescriptionImage(image);
        });
    }

    document.querySelectorAll('[data-carousel]').forEach(function (carousel) {
        var slides = Array.from(carousel.querySelectorAll('.model-slide'));
        var controls = carousel.querySelector('.carousel-controls');
        var status = carousel.querySelector('[data-carousel-status]');
        var picker = document.querySelector('[data-model-picker]');
        var current = 0;
        var touch = null;
        if (!slides.length) return;
        carousel.tabIndex = 0;
        function show(index, announce) {
            current = (index + slides.length) % slides.length;
            var focused = document.activeElement;
            var focusInOldSlide = slides.some(function (slide, i) {
                return i !== current && slide.contains(focused);
            });
            slides.forEach(function (slide, i) { slide.hidden = i !== current; });
            prepareDescription(slides[current]);
            var title = slides[current].querySelector('h2').textContent;
            status.setAttribute('aria-live', announce ? 'polite' : 'off');
            status.textContent = (current + 1) + ' of ' + slides.length + ' — ' + title;
            if (picker) picker.querySelectorAll('a').forEach(function (link) {
                if (link.hash === '#' + slides[current].id) link.setAttribute('aria-current', 'true');
                else link.removeAttribute('aria-current');
            });
            if (focusInOldSlide) carousel.focus({ preventScroll: true });
        }
        function fromHash() {
            var id;
            try { id = decodeURIComponent(window.location.hash.slice(1)); } catch (error) { return; }
            var index = slides.findIndex(function (slide) { return slide.id === id; });
            if (index < 0) return false;
            show(index, false);
            return true;
        }
        controls.hidden = false;
        carousel.querySelector('[data-previous]').addEventListener('click', function () { show(current - 1, true); });
        carousel.querySelector('[data-next]').addEventListener('click', function () { show(current + 1, true); });
        carousel.addEventListener('keydown', function (event) {
            if (event.altKey || event.ctrlKey || event.metaKey || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
            var index = current;
            if (event.key === 'ArrowRight') index++;
            else if (event.key === 'ArrowLeft') index--;
            else if (event.key === 'Home') index = 0;
            else if (event.key === 'End') index = slides.length - 1;
            else return;
            event.preventDefault();
            show(index, true);
        });
        carousel.addEventListener('touchstart', function (event) {
            touch = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
        }, { passive: true });
        carousel.addEventListener('touchend', function (event) {
            if (!touch || !event.changedTouches.length) return;
            var dx = event.changedTouches[0].clientX - touch.x;
            var dy = event.changedTouches[0].clientY - touch.y;
            touch = null;
            if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                if (event.cancelable) event.preventDefault();
                show(current + (dx < 0 ? 1 : -1), true);
            }
        }, { passive: false });
        carousel.addEventListener('touchcancel', function () { touch = null; });
        if (picker) picker.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function (event) {
                var index = slides.findIndex(function (slide) { return link.hash === '#' + slide.id; });
                if (index >= 0) {
                    event.preventDefault();
                    show(index, true);
                    try { window.history.replaceState(null, '', link.hash); } catch (error) { /* Optional address update. */ }
                }
            });
        });
        if (!fromHash()) show(0, false);
        window.addEventListener('hashchange', fromHash);
    });

    var selectedModel = '';
    try { selectedModel = (new URLSearchParams(window.location.search).get('model') || '').replace(/[\u0000-\u001f\u007f]/g, ' ').slice(0, 120); } catch (error) { /* Keep an empty selection. */ }
    document.querySelectorAll('[data-enquiry]').forEach(function (form) {
        var fieldset = form.querySelector('fieldset');
        var result = form.querySelector('.form-result');
        var status = form.querySelector('[data-form-status]');
        var model = form.elements.namedItem('model');
        if (model && selectedModel) model.value = selectedModel;
        fieldset.disabled = false;

        function mark(field, text) {
            var error = form.querySelector('#' + field.id + '-error');
            field.setAttribute('aria-invalid', text ? 'true' : 'false');
            if (error) { error.textContent = text; error.hidden = !text; }
        }
        function validate() {
            var first = null;
            Array.from(fieldset.querySelectorAll('input, textarea')).forEach(function (field) {
                var value = field.type === 'checkbox' ? field.checked : field.value.trim();
                var text = '';
                if (field.required && !value) text = field.type === 'checkbox'
                    ? 'Please confirm that you have read the Privacy Policy.'
                    : 'Please complete this field.';
                else if (field.type === 'email' && value && field.validity.typeMismatch) text = 'Please enter a valid email address.';
                else if (field.maxLength > 0 && String(field.value).length > field.maxLength) text = 'Please shorten this entry.';
                mark(field, text);
                if (text && !first) first = field;
            });
            if (first) {
                status.textContent = 'Please check the highlighted fields. No email has been prepared.';
                first.focus();
                return false;
            }
            status.textContent = '';
            return true;
        }
        function value(name) { var field = form.elements.namedItem(name); return field ? field.value.trim() : ''; }
        function prepare() {
            result.hidden = true;
            if (!validate()) return;
            var subject = config.emailSubject + (value('model') ? ' — ' + value('model') : '');
            var body = ['To: ' + company.name, '', 'Name: ' + value('name'), 'Company: ' + value('company'),
                'Email: ' + value('email'), 'Phone: ' + value('phone'), 'Model: ' + value('model'),
                '', 'Message:', value('message'), '', 'I have read the website Privacy Policy.'].join('\r\n');
            var draft = 'Subject: ' + subject + '\r\n\r\n' + body;
            var url = 'mailto:' + company.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
            result.querySelector('textarea').value = draft;
            var open = result.querySelector('[data-open-email]');
            open.href = url;
            open.hidden = url.length > 8000;
            result.querySelector('[data-long-email]').hidden = url.length <= 8000;
            result.hidden = false;
            result.focus();
        }
        form.querySelector('[data-prepare]').addEventListener('click', prepare);
        form.addEventListener('submit', function (event) { event.preventDefault(); prepare(); });
        fieldset.addEventListener('input', function (event) {
            if (event.target.id) mark(event.target, '');
            result.hidden = true;
            status.textContent = '';
        });
        fieldset.addEventListener('change', function () { result.hidden = true; });
        result.querySelector('[data-copy]').addEventListener('click', async function () {
            var text = result.querySelector('textarea');
            var notice = result.querySelector('[data-copy-status]');
            try {
                if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
                await navigator.clipboard.writeText(text.value);
                notice.textContent = 'Draft copied. Paste it into an email and send it to ' + company.email + '.';
            } catch (error) {
                text.focus(); text.select();
                notice.textContent = 'Select Copy in your browser, then paste the draft into your email application.';
            }
        });
    });

    var note = document.querySelector('.privacy-note');
    if (note) {
        var dismissed = false;
        try { dismissed = window.sessionStorage.getItem('privacy-note-dismissed') === 'yes'; } catch (error) { /* Storage is optional. */ }
        note.hidden = dismissed;
        note.querySelector('button').addEventListener('click', function () {
            note.hidden = true;
            try { window.sessionStorage.setItem('privacy-note-dismissed', 'yes'); } catch (error) { /* Keep the current page usable. */ }
        });
    }
    if (window.IntersectionObserver && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
            });
        }, { threshold: 0.08 });
        document.querySelectorAll('[data-reveal]').forEach(function (node) { observer.observe(node); });
    }
})();
