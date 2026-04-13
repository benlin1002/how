/**
 * 追趕問題 - 核心動畫邏輯 (手動時間軸版)
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 元素選取 ---
    const timeSlider = document.getElementById('time-slider');
    const btnReset = document.getElementById('btn-reset');
    
    const timeVal = document.getElementById('time-val');
    const distAVal = document.getElementById('dist-a-val');
    const distBVal = document.getElementById('dist-b-val');
    const gapVal = document.getElementById('gap-val');
    
    const cargoA = document.getElementById('cargo-a');
    const cargoB = document.getElementById('cargo-b');
    const trackA = document.getElementById('track-a');
    const trackB = document.getElementById('track-b');
    const gapIndicator = document.getElementById('gap-indicator');
    const gapLabelText = document.getElementById('gap-label-text');
    
    const resultBox = document.getElementById('result-box');
    const guideBox = document.getElementById('guide-box');
    const finalTime = document.getElementById('final-time');
    const descTime = document.getElementById('desc-time');
    const descGap = document.getElementById('desc-gap');
    const resultMath = document.getElementById('result-math');

    // --- 初始狀態 ---
    let state = {
        time: 0,
        speedA: 3, // m/s
        speedB: 5, // m/s
        maxTime: 10,
        pixelsPerMeter: 0
    };

    // --- 計算像素比例 ---
    function calculateScale() {
        const trackWidth = trackA.offsetWidth;
        const maxDist = state.speedB * state.maxTime; // 50m
        state.pixelsPerMeter = (trackWidth - 48) / maxDist; // 扣除貨物寬度
    }

    window.addEventListener('resize', () => {
        calculateScale();
        render(); // 縮放時重新渲染位置
    });
    calculateScale();

    // --- 渲染函式 ---
    function render() {
        const distA = state.time * state.speedA;
        const distB = state.time * state.speedB;
        const gap = distB - distA;

        // 更新數據看板
        timeVal.textContent = state.time;
        distAVal.textContent = distA;
        distBVal.textContent = distB;
        gapVal.textContent = gap;

        // 更新貨物位置
        const posA = distA * state.pixelsPerMeter;
        const posB = distB * state.pixelsPerMeter;

        // 使用 GSAP 讓移動更順滑一點點 (或者直接用 CSS)
        gsap.to(cargoA, { x: posA, duration: 0.3, ease: "power2.out" });
        gsap.to(cargoB, { x: posB, duration: 0.3, ease: "power2.out" });

        // 更新差距指示器
        if (gap > 0.1) {
            gapIndicator.style.display = 'block';
            gapIndicator.style.left = (posA + 24) + 'px';
            gapIndicator.style.width = (posB - posA) + 'px';
            gapLabelText.textContent = `相差 ${gap}m`;
        } else {
            gapIndicator.style.display = 'none';
        }

        // 處理輸送帶滾動動畫樣式 (視為手動時的小細節)
        if (state.time > 0) {
            trackA.classList.add('running');
            trackB.classList.add('running');
        } else {
            trackA.classList.remove('running');
            trackB.classList.remove('running');
        }

        // 聯動結果面板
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
        
        const finalGap = (state.speedB - state.speedA) * state.maxTime;
        finalTime.textContent = state.maxTime;
        descTime.textContent = state.maxTime;
        descGap.textContent = finalGap;
        resultMath.textContent = finalGap;

        // 醒目動畫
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
