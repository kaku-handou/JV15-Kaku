$(document).ready(function(){
    $('.hamburger-menu').on('click', function(){
        $('.nav-menu').toggleClass('open');
        $(this).toggleClass('active');
    });

    $('.media-header').on('click', function() {
        $(this).toggleClass('open');
    });

    const galleryWrapper = $('.gallery-wrapper');
    const galleryItems = $('.gallery-item');
    const totalItems = galleryItems.length;
    const itemsPerPage = 3;

    let currentIndex = 0;

    function updateGallery() {
        const offset = -currentIndex * galleryItems.outerWidth(true);
        galleryWrapper.css('transform', `translateX(${offset}px)`);

        if (currentIndex === 0) {
            $('.prev-button').prop('disabled', true).css('opacity', 0.5);
        } else {
            $('.prev-button').prop('disabled', false).css('opacity', 1);
        }
        
        if (currentIndex >= totalItems - itemsPerPage) {
            $('.next-button').prop('disabled', true).css('opacity', 0.5);
        } else {
            $('.next-button').prop('disabled', false).css('opacity', 1);
        }
    }

    updateGallery();

    $('.next-button').on('click', function() {
        if (currentIndex < totalItems - itemsPerPage) {
            currentIndex++;
            updateGallery();
        }
    });

    $('.prev-button').on('click', function() {
        if (currentIndex > 0) {
            currentIndex--;
            updateGallery();
        }
    });

    const goTopButton = $('.go-to-top');
    const footer = $('.footer');

    $(window).on('scroll', function() {
        const scrollPosition = $(this).scrollTop();
        const footerPosition = footer.offset().top;
        
        if (scrollPosition > footerPosition - $(window).height() + 50) {
            goTopButton.addClass('is-visible');
        } else {
            goTopButton.removeClass('is-visible');
        }
    });

    goTopButton.on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: 0
        }, 500);
    });
});