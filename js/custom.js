  
  $(document).ready(function(){
  'use strict';
  // -------------------------------------------------
      //  All your original JS (cleaned & wrapped once)
      // -------------------------------------------------
      jQuery(document).ready(function ($) {
        'use strict';

        // ---- Slick Slider ----
        $('.your-class').slick({
            dots: true,
            infinite: true,
            autoplay: true,
            autoplaySpeed: 2000,
            slidesToShow: 4,
            centerMode: true,
            centerPadding: '60px',
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {slidesToShow: 3, slidesToScroll: 3}
                },
                {
                    breakpoint: 600,
                    settings: {slidesToShow: 2, slidesToScroll: 2}
                },
                {
                    breakpoint: 480,
                    settings: {slidesToShow: 1, slidesToScroll: 1}
                }
            ]
        });

        // ---- Owl Carousel ----
        $('.owl-slider').owlCarousel({
            navText: ["<i class='fa fa-chevron-left'></i>", "<i class='fa fa-chevron-right'></i>"],
            loop: true,
            items: 5,
            margin: 15,
            nav: true,
            dots: true,
            autoplay: true,
            center: true,
            freeDrag: false,
            lazyLoad: true,
            autoplayTimeout: 9000,
            autoplayHoverPause: true,
            smartSpeed: 250,
            autoHeight: true,
            responsiveClass: true,
            responsive: {
                0: {items: 1, nav: true, dots: true},
                600: {items: 2, nav: false, dots: true},
                1000: {items: 3, nav: true, dots: true},
                1400: {items: 3, nav: true, dots: true}
            }
        });

        // ---- Plus / Minus Counter ----
        $('.btn-minus').on('click', function () {
            var $input = $(this).parent().siblings('input');
            var val = parseInt($input.val(), 10);
            if (val > 1) $input.val(val - 1);
        });
        $('.btn-plus').on('click', function () {
            var $input = $(this).parent().siblings('input');
            var val = parseInt($input.val(), 10);
            $input.val(val + 1);
        });

        // ---- Back to top ----
        $(window).scroll(function () {
            $(this).scrollTop() > 300 ? $('.top-arrow').fadeIn() : $('.top-arrow').fadeOut();
        });
        $('.top-arrow').on('click', function () {
            $('html, body').animate({scrollTop: 0}, 800);
            return false;
        });

        // ---- Notification Popup ----
        setInterval(function () {
            $('.custom-social-proof').stop().slideToggle('slow');
        }, 7000);
        $('.custom-close').on('click', function () {
            $('.custom-social-proof').stop().slideToggle('slow');
        });

        // ---- Static Modal (Bootstrap) ----
        $('#basicModal').modal({show: false, backdrop: 'static', keyboard: false});

        // ---- Sidebar toggle ----
        $('.toggle').on('click', function () {
            $('.sidebar-contact, .toggle').toggleClass('active');
        });

        // ---- Sticky Header ----
        $(window).scroll(function () {
            if ($(this).scrollTop() >= 60) {
                $('.myheader').addClass('fixed-header');
            } else {
                $('.myheader').removeClass('fixed-header');
            }
        });

        // ---- Disable cut / copy / paste & right-click ----
        $('body').on('cut copy paste', function (e) { e.preventDefault(); });
        $('body').on('contextmenu', function (e) { return false; });

        // ---- Counter-Up ----
        var $counter = $('.counter');
        if ($counter.length) {
            $counter.counterUp({
                delay: 20,
                time: 3000
            });
        }
    });
  });