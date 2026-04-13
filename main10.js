/**
 * 平均問題 (三數推算) - 核心邏輯 (手動滑桿版)
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 元素選取 ---
    const niniSlider = document.getElementById('nini-slider');
    const btnReset = document.getElementById('btn-reset');
    
    const niniVal = document.getElementById('nini-val');
    const currentAvgVal = document.getElementById('current-avg');
    
    const barPipi = document.getElementById('bar-pipi');
    const barDandan = document.getElementById('bar-dandan');
    const barNini = document.getElementById('bar-nini');
    const barNiniContent = document.getElementById('bar-nini-val');
    
    const avgLine = document.getElementById('avg-line');
    const resultBox = document.getElementById('result-box');
    const guideBox = document.getElementById('guide-box');

    // --- 初始狀態 ---
    let state = {
        pipi: 190,
        dandan: 230,
        nini: 0,
        targetAvg: 250,
        scale: 0.6 // 像素比例
    };

    // --- 渲染函式 ---
    function render() {
        const sum = state.pipi + state.dandan + state.nini;
        const avg = (sum / 3).toFixed(1);

        // 更新數據
        niniVal.textContent = state.nini;
        currentAvgVal.textContent = avg;
        barNiniContent.textContent = state.nini;

        // 更新長條高度
        gsap.to(barPipi, { height: state.pipi * state.scale, duration: 0.3 });
        gsap.to(barDandan, { height: state.dandan * state.scale, duration: 0.3 });
        gsap.to(barNini, { height: state.nini * state.scale, duration: 0.3 });

        // 更新平均線位置 (從底部向上算)
        gsap.to(avgLine, { bottom: avg * state.scale, duration: 0.3 });

        // 判斷是否達成目標
        if (Math.abs(avg - state.targetAvg) < 0.5) {
            currentAvgVal.style.color = "#10b981";
            avgLine.style.borderColor = "#10b981";
            showResult();
        } else {
            currentAvgVal.style.color = "#f43f5e";
            avgLine.style.borderColor = "#f43f5e";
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
    niniSlider.addEventListener('input', (e) => {
        state.nini = parseInt(e.target.value);
        render();
    });

    btnReset.addEventListener('click', () => {
        state.nini = 0;
        niniSlider.value = 0;
        render();
    });

    render();
});
