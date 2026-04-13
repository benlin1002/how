/**
 * 順向速率問題 - 核心動畫邏輯 (手動時間軸版)
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 元素選取 ---
    const timeSlider = document.getElementById('time-slider');
    const btnReset = document.getElementById('btn-reset');
    
    const timeVal = document.getElementById('time-val');
    const distPlatformVal = document.getElementById('dist-platform-val');
    const distWalkVal = document.getElementById('dist-walk-val');
    const totalDistVal = document.getElementById('total-dist-val');
    
    const cargoPerson = document.getElementById('cargo-person');
    const conveyor = document.getElementById('conveyor');
    const trackPlatform = document.getElementById('track-platform');
    
    const vWalkway = document.getElementById('v-walkway');
    const vWalking = document.getElementById('v-walking');
    const vTotal = document.getElementById('v-total');
    
    const resultBox = document.getElementById('result-box');
    const guideBox = document.getElementById('guide-box');

    // --- 初始狀態 ---
    let state = {
        time: 0,
        speedWalkway: 30, // m/min
        speedWalking: 40, // m/min
        maxTime: 4,
        pixelsPerMeter: 0
    };

    // --- 計算像素比例 ---
    function calculateScale() {
        const trackWidth = trackPlatform.offsetWidth - 48;
        const totalMaxDist = (state.speedWalkway + state.speedWalking) * state.maxTime; // 280m
        state.pixelsPerMeter = trackWidth / totalMaxDist;
    }

    window.addEventListener('resize', () => {
        calculateScale();
        render(); 
    });
    calculateScale();

    // --- 渲染函式 ---
    function render() {
        const distWalkway = state.time * state.speedWalkway;
        const distWalk = state.time * state.speedWalking;
        const totalDist = distWalkway + distWalk;

        // 更新數據看板
        timeVal.textContent = state.time;
        distPlatformVal.textContent = distWalkway;
        distWalkVal.textContent = distWalk;
        totalDistVal.textContent = totalDist;

        // 更新位置
        const posTotal = totalDist * state.pixelsPerMeter;
        gsap.to(cargoPerson, { x: posTotal, duration: 0.3, ease: "power2.out" });

        // 更新向量長度 (百分比)
        const walkPercent = (state.speedWalking / (state.speedWalkway + state.speedWalking)) * 100;
        const walkwayPercent = (state.speedWalkway / (state.speedWalkway + state.speedWalking)) * 100;
        
        // 向量長度隨時間伸長
        const timeScale = state.time / state.maxTime;
        vWalkway.style.width = (walkwayPercent * timeScale) + '%';
        vWalking.style.width = (walkPercent * timeScale) + '%';
        vTotal.style.width = (100 * timeScale) + '%';

        // 輸送帶樣式控制
        if (state.time > 0) {
            trackPlatform.classList.add('running');
        } else {
            trackPlatform.classList.remove('running');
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
