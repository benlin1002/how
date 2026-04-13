/**
 * 反向運動問題 - 核心動畫邏輯 (手動時間軸版)
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 元素選取 ---
    const timeSlider = document.getElementById('time-slider');
    const btnReset = document.getElementById('btn-reset');
    
    const timeVal = document.getElementById('time-val');
    const distLVal = document.getElementById('dist-l-val');
    const distRVal = document.getElementById('dist-r-val');
    const sumVal = document.getElementById('sum-val');
    
    const cargoL = document.getElementById('cargo-l');
    const cargoR = document.getElementById('cargo-r');
    const trackL = document.getElementById('track-l');
    const sumIndicator = document.getElementById('sum-indicator');
    const sumLabelText = document.getElementById('sum-label-text');
    
    const resultBox = document.getElementById('result-box');
    const guideBox = document.getElementById('guide-box');

    // --- 初始狀態 ---
    let state = {
        time: 0,
        speedL: 4, // m/s 小昌
        speedR: 6, // m/s 小平
        maxTime: 10,
        pixelsPerMeter: 0,
        centerPx: 0
    };

    // --- 計算像素比例 ---
    function calculateScale() {
        const trackWidth = trackL.offsetWidth;
        state.centerPx = trackWidth / 2;
        
        // 假設兩邊加起來最多 100m 正好接近邊緣
        // 給予一點緩衝空間，假設總展開面為 120m
        const totalMeterCapacity = 120; 
        state.pixelsPerMeter = trackWidth / totalMeterCapacity;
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
        const totalSum = distL + distR;

        // 更新數據看板
        timeVal.textContent = state.time;
        distLVal.textContent = distL;
        distRVal.textContent = distR;
        sumVal.textContent = totalSum;

        // 更新貨物位置 (相對於中心點)
        const offsetL = distL * state.pixelsPerMeter;
        const offsetR = distR * state.pixelsPerMeter;

        // 計算絕對左側偏移 (因為 CSS 已經用了 left: 50% + margin-left: -24px)
        // 我們改用 x (translateX) 來控制位移
        gsap.to(cargoL, { x: -offsetL, duration: 0.3, ease: "power2.out" });
        gsap.to(cargoR, { x: offsetR, duration: 0.3, ease: "power2.out" });

        // 更新總距離指示器
        if (totalSum > 0.1) {
            sumIndicator.style.display = 'block';
            
            // 指示器起點：中心點 - 左偏移
            const startPx = state.centerPx - offsetL;
            const widthPx = offsetL + offsetR;
            
            sumIndicator.style.left = startPx + 'px';
            sumIndicator.style.width = widthPx + 'px';
            sumLabelText.textContent = `總距離 ${totalSum}m`;
        } else {
            sumIndicator.style.display = 'none';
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
