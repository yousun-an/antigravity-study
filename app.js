document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('surveyForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const spinner = submitBtn.querySelector('.spinner');
    const successScreen = document.getElementById('successScreen');

    // Webhook URL 지정 (Google Apps Script 배포 URL 등으로 교체해야 함)
    // 현재는 더미 URL로 시뮬레이션
    const WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwYOUR_SCRIPT_ID/exec'; 

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // UI 상태 변경: 로딩 스피너 표시
        submitBtn.disabled = true;
        btnText.classList.add('hidden');
        spinner.classList.remove('hidden');

        // 폼 데이터 수집
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // 제출 시각 추가
        data.timestamp = new Date().toISOString();

        try {
            // 실제 배포 시에는 아래 fetch 주석을 해제하여 Webhook으로 전송합니다.
            /*
            const response = await fetch(WEBHOOK_URL, {
                method: 'POST',
                mode: 'no-cors', // CORS 우회 (Google Apps Script 특성상 no-cors 사용)
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            */

            // 개발 및 테스트를 위한 인위적인 지연 (1.5초 후 성공 처리)
            await new Promise(resolve => setTimeout(resolve, 1500));
            console.log('Webhook으로 전송될 데이터:', data);

            // 성공 시 UI 처리
            form.classList.add('hidden');
            successScreen.classList.remove('hidden');
            
            // 상단으로 스크롤 이동
            window.scrollTo({ top: 0, behavior: 'smooth' });

        } catch (error) {
            console.error('제출 중 오류 발생:', error);
            alert('설문 제출 중 오류가 발생했습니다. 네트워크 상태를 확인하고 다시 시도해주세요.');
            
            // 오류 시 버튼 상태 복구
            submitBtn.disabled = false;
            btnText.classList.remove('hidden');
            spinner.classList.add('hidden');
        }
    });

    // 입력 필드 애니메이션 효과 추가 (옵션)
    const inputs = document.querySelectorAll('input[type="text"], textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.transform = 'scale(1.01)';
            input.parentElement.style.transition = 'transform 0.2s';
        });
        input.addEventListener('blur', () => {
            input.parentElement.style.transform = 'scale(1)';
        });
    });
});
