$(function () {
    $('#year').text(new Date().getFullYear());
});



$(function () {
    var $header = $('#siteHeader');
    var $nav = $('#mainNav');
    var $drop = $('#servicesDrop');

    function checkScroll() {
        var solid = $(window).scrollTop() > 50 || $nav.hasClass('show');
        $header.toggleClass('scrolled', solid);
    }
    $(window).on('scroll', checkScroll);
    checkScroll();

    $nav.on('show.bs.collapse', function () { $header.addClass('scrolled'); });
    $nav.on('hidden.bs.collapse', checkScroll);

    function isDesktop() { return window.innerWidth >= 992; }
    function openDrop() { $drop.addClass('open').find('.dropdown-menu').addClass('show'); }
    function closeDrop() { $drop.removeClass('open').find('.dropdown-menu').removeClass('show'); }

    $drop.on('mouseenter', function () { if (isDesktop()) openDrop(); });
    $drop.on('mouseleave', function () { if (isDesktop()) closeDrop(); });

    $drop.children('.dropdown-toggle').on('click', function (e) {
        if (!isDesktop()) {
            e.preventDefault();
            $drop.hasClass('open') ? closeDrop() : openDrop();
        }
    });

    $(window).on('resize', function () {
        closeDrop();
        if (isDesktop()) { $nav.removeClass('show'); checkScroll(); }
    });
});






$(function () {
    var logo = document.getElementById('flyLogo');
    var tilt = document.getElementById('flyTilt');

    var slots = Array.prototype.slice.call(document.querySelectorAll('[data-logo-slot]'));
    if (!slots.length) { return; }

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var rects = [];
    var stops = [];
    var mouseX = 0, mouseY = 0;
    var curX = 0, curY = 0;

    function pageRect(el) {
        var r = el.getBoundingClientRect();
        return { x: r.left + window.pageXOffset, y: r.top + window.pageYOffset, w: r.width, h: r.height };
    }

    function lerp(a, b, t) { return a + (b - a) * t; }
    function ease(p) { return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }

    function measure() {
        var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        rects = slots.map(pageRect);
        stops = [];

        rects.forEach(function (r, i) {
            var sc = r.y + r.h / 2 - window.innerHeight * 0.5;
            sc = Math.min(Math.max(sc, 0), maxScroll);
            if (i === 0) { sc = 0; }
            if (i > 0 && sc <= stops[i - 1]) { sc = stops[i - 1] + 1; }
            stops.push(sc);
        });
    }

    $(window).on('mousemove', function (e) {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    function frame() {
        var s = window.pageYOffset;

        var i = 0;
        while (i < stops.length - 1 && s >= stops[i + 1]) { i++; }

        var e = 0;
        if (i < stops.length - 1) {
            var p = (s - stops[i]) / (stops[i + 1] - stops[i]);
            p = Math.min(Math.max(p, 0), 1);
            p = Math.min(Math.max((p - 0.2) / 0.6, 0), 1);
            e = ease(p);
        }

        var A = rects[i];
        var B = rects[Math.min(i + 1, rects.length - 1)];

        var x = lerp(A.x, B.x, e);
        var y = lerp(A.y, B.y, e) - s;
        var w = lerp(A.w, B.w, e);
        var h = lerp(A.h, B.h, e);

        if (!reduce) { x += Math.sin(Math.PI * e) * 70 * (i % 2 === 0 ? -1 : 1); }

        logo.style.width = w + 'px';
        logo.style.height = h + 'px';
        logo.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';

        curX += (mouseX - curX) * 0.08;
        curY += (mouseY - curY) * 0.08;
        var spin = reduce ? 0 : (i + e) * 360;
        tilt.style.transform = 'rotateX(' + (-curY * 14) + 'deg) rotateY(' + (curX * 18 + spin) + 'deg)';

        requestAnimationFrame(frame);
    }

    measure();
    $(window).on('load resize', measure);
    setTimeout(measure, 600);
    requestAnimationFrame(frame);
});





$(function () {
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting) { $(en.target).addClass('in'); io.unobserve(en.target); }
            });
        }, { threshold: 0.2 });
        $('.reveal-3d').each(function () { io.observe(this); });
    } else {
        $('.reveal-3d').addClass('in');
    }
});


$(function () {
    $('#priceSwitch button').on('click', function () {
        $('#priceSwitch button').removeClass('on');
        $(this).addClass('on');
        $('.plan-group').hide();
        $('#' + $(this).data('plan')).show();
    });
});










$(function () {
    $('.tilt-3d').on('mousemove', function (e) {
        var r = this.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        this.style.transform = 'perspective(700px) rotateX(' + (-y * 14) + 'deg) rotateY(' + (x * 14) + 'deg) translateZ(10px)';
    }).on('mouseleave', function () { this.style.transform = ''; });
});




$(function () {
    var $shapes = $('#hero3d .shape');
    $('#home').on('mousemove', function (e) {
        var cx = e.clientX / window.innerWidth - 0.5;
        var cy = e.clientY / window.innerHeight - 0.5;
        $shapes.each(function () {
            var d = parseFloat($(this).data('depth'));
            $(this).css('transform', 'translate3d(' + (-cx * d) + 'px,' + (-cy * d) + 'px,0)');
        });
    });
});




$(function () {
    /* card rotates toward the mouse, resets on leave (desktop only) */
    $('.tilt-card').on('mousemove', function (e) {
        var r = this.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        this.style.transform = 'perspective(800px) rotateX(' + (-y * 10) + 'deg) rotateY(' + (x * 10) + 'deg) translateZ(8px)';
    }).on('mouseleave', function () {
        this.style.transform = '';
    });
});





$(function () {
    /* card rotates toward the mouse, resets on leave (desktop only) */
    $('.tilt-card').on('mousemove', function (e) {
        var r = this.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        this.style.transform = 'perspective(800px) rotateX(' + (-y * 10) + 'deg) rotateY(' + (x * 10) + 'deg) translateZ(8px)';
    }).on('mouseleave', function () {
        this.style.transform = '';
    });
});