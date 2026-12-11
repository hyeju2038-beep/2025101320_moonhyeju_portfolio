// 1126 수업 예제: 버튼으로 body의 dark 클래스를 켜고 끕니다.
const modeBtn = document.querySelector('#mode');

modeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');

    if (document.body.classList.contains('dark')) {
        modeBtn.textContent = '라이트 모드';
    } else {
        modeBtn.textContent = '다크 모드';
    }
});

const menuBtn = document.querySelector('#hamburger-btn');
const menu = document.querySelector('#menu');

menuBtn.addEventListener('click', () => {
    menu.classList.toggle('active');
});

const tabItem = document.querySelectorAll('.tab1, .tab2');
const tabInner = document.querySelectorAll('.panel1, .panel2');

tabItem.forEach((tab, idx) => {
    tab.addEventListener('click', function () {
        tabInner.forEach((inner) => {
            inner.classList.remove('active');
        });

        tabItem.forEach((item) => {
            item.classList.remove('active');
        });

        tabItem[idx].classList.add('active');
        tabInner[idx].classList.add('active');
    });
});


const bgm = document.querySelector('#bgm');
const musicButton = document.querySelector('#music-button');

musicButton.addEventListener('click', () => {
    musicButton.classList.toggle('playing');

    if (musicButton.classList.contains('playing')) {
        bgm.play();
    } else {
        bgm.pause();
    }
});

bgm.addEventListener('ended', () => {
    musicButton.classList.remove('playing');
});


window.addEventListener("scroll", function () {
    const scrolled = window.scrollY;   // 지금까지 내려온 거리
    const total = document.documentElement.scrollHeight - window.innerHeight;   // 내려갈 수 있는 전체 거리
    const percent = (scrolled / total) * 100;
    document.querySelector(".progress-bar").style.width = percent + "%";
});

AOS.init();
