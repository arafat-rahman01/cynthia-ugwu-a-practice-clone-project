document.addEventListener("DOMContentLoaded", function() {
    const scroll = new LocomotiveScroll({
        el: document.querySelector('#main'),
        smooth: true
    });
    
    function firstPageAnim(){
        var tl = gsap.timeline();

        tl.from("#nav", {
            y: '-10',
            opacity: 0,
            duration: 2,
            ease: Expo.easeInOut
        })
        .to(".boundingelem", {
            y: '0',
            duration: 1.5,
            ease: Expo.easeInOut,
            stagger: 0.2
        });
    }

    function circleMouseFollower(){
        let minicircle = document.querySelector("#minicircle");
        window.addEventListener("mousemove", function(details){
            requestAnimationFrame(() => {
                minicircle.style.transform = `translate(${details.clientX}px, ${details.clientY}px)`;
            });
        });
    }
    circleMouseFollower();
    firstPageAnim();
});
