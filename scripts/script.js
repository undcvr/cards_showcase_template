var swiper = new Swiper(".mySwiper", {
    effect: "cards",
    grabCursor: true,
});

intervalId = window.setInterval(function () {
    let indx = $('.swiper-slide-active').index() + 1;
    $('.cont').css({'background': `url(./backgrounds/bg${indx}.jpg)`});
    
}, 5);

$(document).mousemove(function(e) {
    $('.cursor-dot').css({'top': e.clientY + 'px', 'left': e.clientX + 'px'});
    $('.cursor-border').css({'top': e.clientY + 'px', 'left': e.clientX + 'px'});
})

$(document).click(function() {
    $('.cursor-border').css({'width': '40px', 'height': '40px'});
    setTimeout(() => {
        $('.cursor-border').css({'width': '50px', 'height': '50px'});
    }, 100)
})

$(document).mousedown(function() {
    $('.cursor-border').css({'width': '40px', 'height': '40px'});
})

$(document).mouseup(function() {
    $('.cursor-border').css({'width': '50px', 'height': '50px'});
})

$('.link').hover(function() {
    $('.link-txt').css('animation', 'tricker 1.5s linear infinite')
}, function() {
    $('.link-txt').css('animation', 'none')
})

$('.link').click(function(evt) {
    onclick="location.href='https://www.figma.com/community/file/1084211445369787484';"
    window.open(evt.target.href, '_blank');
})

let footerLink = $('.footer-link');
let footerIcon = $('.footer-icon')
let footerIconHover = $('.footer-icon-hover')

footerLink.hover(function() {
    let iconsIndx = $(this).index();
    if(iconsIndx == 0) {
        $(footerLink[iconsIndx]).css({'filter': 'drop-shadow(0px 0px 7px #EA60F3)'});
        $(footerIcon[iconsIndx]).css({'opacity': '0'});
        $(footerIconHover[iconsIndx]).css('opacity', '1');
    } else if(iconsIndx == 1) {
        $(footerLink[iconsIndx]).css({'filter': 'drop-shadow(0px 0px 7px #0A8FDE)'});
        $(footerIcon[iconsIndx]).css({'opacity': '0'});
        $(footerIconHover[iconsIndx]).css('opacity', '1');
    }
    else if(iconsIndx == 2) {
        $(footerLink[iconsIndx]).css({'filter': 'shadow(0px 0px 7px #8F9DE2)'});
        $(footerIcon[iconsIndx]).css({'opacity': '0'});
        $(footerIconHover[iconsIndx]).css('opacity', '1');
    }
}, function() {
    $(footerLink).css({'filter': 'none'});
    $(footerIcon).css({'opacity': '1'});
    $(footerIconHover).css('opacity', '0');
})