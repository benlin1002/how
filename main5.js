/**
 * 逆向速率問題 - 核心動畫邏輯 (手動時間軸版)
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
        speedWalking: 45, // m/min
        maxTime: 4,
        pixelsPerMeter: 0
    };

    // --- 計算像素比例 ---
    function calculateScale() {
        const trackWidth = trackPlatform.offsetWidth;
        // 總前進距離為 60m，設定一個適合展示的比例
        state.pixelsPerMeter = (trackWidth * 0.7) / (state.speedWalking * state.maxTime);
    }

    window.addEventListener('resize', () => {
        calculateScale();
        render(); 
    });
    calculateScale();

    // --- 渲染函式 ---
    function render() {
        const netSpeed = state.speedWalking - state.speedWalkway;
        const distWalkway = state.time * state.speedWalkway;
        const distWalk = state.time * state.speedWalking;
        const totalDist = state.time * netSpeed;

        // 更新數據看板數據
        timeVal.textContent = state.time;
        distPlatformVal.textContent = distWalkway;
        distWalkVal.textContent = distWalk;
        totalDistVal.textContent = totalDist;

        // 更新位置 (向左移動為負)
        const posTotal = totalDist * state.pixelsPerMeter;
        gsap.to(cargoPerson, { x: -posTotal, duration: 0.3, ease: "power2.out" });

        // 更新向量長度
        const timeScale = state.time / state.maxTime;
        vWalkway.style.width = (33 * timeScale) + '%'; // 30 / 90 * 100 appx
        vWalking.style.width = (50 * timeScale) + '%';  // 45 / 90 * 100
        vTotal.style.width = (16 * timeScale) + '%';   // 15 / 90 * 100 
        // 這裡比例僅供視覺示意

        // 輸送帶樣式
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

    render();
});
