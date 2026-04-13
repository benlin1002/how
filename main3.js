/**
 * 相向運動問題 - 核心動畫邏輯 (手動時間軸版)
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 元素選取 ---
    const timeSlider = document.getElementById('time-slider');
    const btnReset = document.getElementById('btn-reset');
    
    const timeVal = document.getElementById('time-val');
    const distLVal = document.getElementById('dist-l-val');
    const distRVal = document.getElementById('dist-r-val');
    const gapVal = document.getElementById('gap-val');
    
    const cargoL = document.getElementById('cargo-l');
    const cargoR = document.getElementById('cargo-r');
    const trackMain = document.getElementById('track-main');
    const meetingGap = document.getElementById('meeting-gap');
    const gapLabelText = document.getElementById('gap-label-text');
    
    const resultBox = document.getElementById('result-box');
    const guideBox = document.getElementById('guide-box');

    // --- 初始狀態 ---
    let state = {
        time: 0,
        speedL: 56, // m/min 小哲
        speedR: 64, // m/min 君君
        totalDist: 960,
        maxTime: 8,
        pixelsPerMeter: 0
    };

    // --- 計算像素比例 ---
    function calculateScale() {
        const trackWidth = trackMain.offsetWidth - 48; // 扣除貨物寬度
        state.pixelsPerMeter = trackWidth / state.totalDist;
    }

    window.addEventListener('resize', () => {
        calculateScale();
        render(); 
    });
    calculateScale();

    // --- 渲染函式 ---
    function render() {
        const distL = state.time * state.speedL;
        const distR = state.time * state.speedR;
        const remaining = Math.max(0, state.totalDist - (distL + distR));

        // 更新數據看板
        timeVal.textContent = state.time;
        distLVal.textContent = distL;
        distRVal.textContent = distR;
        gapVal.textContent = remaining;

        // 更新位置
        const posL = distL * state.pixelsPerMeter;
        const posR = distR * state.pixelsPerMeter;

        gsap.to(cargoL, { x: posL, duration: 0.3, ease: "power2.out" });
        gsap.to(cargoR, { x: -posR, duration: 0.3, ease: "power2.out" });

        // 更新間距指示器
        if (remaining > 5) {
            meetingGap.style.display = 'flex';
            meetingGap.style.left = (posL + 24) + 'px';
            meetingGap.style.width = (trackMain.offsetWidth - 48 - posL - posR) + 'px';
            gapLabelText.textContent = `相距 ${remaining}m`;
        } else {
            meetingGap.style.display = 'none';
        }

        // 聯動結果
        if (state.time == state.maxTime) {
            showResult();
        } else {
            resultBox.classList.add('hidden');
            guideBox.classList.remove('hidden');
        }
    }

    function showResult() {
        resultBox.classList.remove('hidden');
        guideBox.classList.add('hidden');
        gsap.fromTo(resultBox, 
            { scale: 0.9, opacity: 0 }, 
            { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }
        );
    }

    // --- 事件監聽 ---
    timeSlider.addEventListener('input', (e) => {
        state.time = parseInt(e.target.value);
        render();
    });

    btnReset.addEventListener('click', () => {
        state.time = 0;
        timeSlider.value = 0;
        render();
    });

    // 初始渲染
    render();
});
