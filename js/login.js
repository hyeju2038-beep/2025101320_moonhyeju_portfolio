const loginForm = document.querySelector('#login-form');
const joinForm = document.querySelector('#join-form');

if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();
        alert('로그인 화면 예제입니다. 실제 계정 인증은 연결되어 있지 않습니다.');
    });
}

if (joinForm) {
    joinForm.addEventListener('submit', (event) => {
        event.preventDefault();
        alert('회원가입 화면 예제입니다. 입력 정보는 서버에 저장되지 않습니다.');
        window.location.href = 'login.html';
    });
}