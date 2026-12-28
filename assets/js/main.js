/*===== MENU SHOW =====*/ 
const showMenu = (toggleId, navId) =>{
    const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId)

    if(toggle && nav){
        toggle.addEventListener('click', ()=>{
            nav.classList.toggle('show')
        })
    }
}
showMenu('nav-toggle','nav-menu')

/*===== REMOVE MENU MOBILE =====*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    navMenu.classList.remove('show')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*===== SCROLL SECTIONS ACTIVE LINK =====*/
const sections = document.querySelectorAll('section[id]')

window.addEventListener('scroll', scrollActive)

function scrollActive(){
    const scrollY = window.pageYOffset

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight
        const sectionTop = current.offsetTop - 50;
        sectionId = current.getAttribute('id')

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.add('active')
        }else{
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.remove('active')
        }
    })
}

/*===== SCROLL REVEAL ANIMATION =====*/
// Content drops in from above as it comes into view and replays each time you come back to it,
// like the original site, but shorter and softer. Two observers: one shows an element once it is
// on screen, the other hides it again only after it is well off screen, so the 36px drop can never
// push it back across the edge and make it flicker. Transform and opacity only, so it stays smooth.
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// [selector, base delay ms, stagger ms between siblings, start position]
const revealGroups = [
    ['.section-title', 0, 0],
    ['.home__title', 0, 0],
    ['.home__tagline', 250, 0],
    ['.home__button', 400, 100],
    ['.home__scroll', 650, 0],
    ['.ab', 0, 0, 'left'],
    ['.about__container .about__subtitle', 100, 0],
    ['.about__container .about__profession', 180, 0],
    ['.about__social-icon', 260, 70],
    ['.about__text', 380, 0],
    ['.experience__role .about__subtitle', 0, 0],
    ['.experience__role .about__profession', 100, 0],
    ['.experience__points li', 150, 90],
    ['.experience__tags .skills__name', 0, 35],
    ['.skills__group .skills__subtitle', 0, 0],
    ['.skills__group .skills__name', 100, 30],
    ['.portfolio__container h4', 0, 0],
    ['.portfolio__video', 100, 0],
    ['.portfolio__img', 100, 0],
    ['.portfolio__desc', 180, 0],
    ['.portfolio__details', 260, 0],
    ['.blogs__name > div > a', 0, 0],
    ['.blog__links li', 0, 80],
    ['#read__more', 150, 0],
    ['.contact__subtitle', 0, 0],
    ['.contact__text', 100, 0],
    ['.contact__input', 150, 80],
    ['.contact__button', 350, 0],
]
const MAX_DELAY = 800  // long tag lists shouldn't keep the last tag waiting

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const targets = []
    revealGroups.forEach(([selector, base, stagger, from]) => {
        document.querySelectorAll(selector).forEach(el => {
            if (el.classList.contains('reveal')) return
            // Stagger counts only siblings from the same group, so each list starts from zero
            const siblings = [...el.parentElement.children].filter(c => c.matches(selector))
            const delay = Math.min(base + siblings.indexOf(el) * stagger, MAX_DELAY)
            el.style.setProperty('--reveal-delay', delay + 'ms')
            el.classList.add('reveal')
            if (from === 'left') el.classList.add('reveal--left')
            targets.push(el)
        })
    })

    // Show once the element's top is inside the visible area below the fixed header
    const showObserver = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-visible') })
    }, {rootMargin: '-64px 0px -8% 0px', threshold: 0})

    // Hide only once it is more than 120px off screen, so it is ready to replay next time
    const resetObserver = new IntersectionObserver(entries => {
        entries.forEach(e => { if (!e.isIntersecting) e.target.classList.remove('is-visible') })
    }, {rootMargin: '120px 0px 120px 0px', threshold: 0})

    targets.forEach(el => { showObserver.observe(el); resetObserver.observe(el) })
}

/*===== BACK TO TOP =====*/
// Only show the button once the hero is mostly scrolled away, so it never sits over the intro
const toTop = document.querySelector('.to-top')
if (toTop) {
    const toggleToTop = () => toTop.classList.toggle('is-shown', window.scrollY > window.innerHeight * 0.6)
    window.addEventListener('scroll', toggleToTop, {passive: true})
    toggleToTop()
}
