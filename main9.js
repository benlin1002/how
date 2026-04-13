/**
 * 年齡問題 (倍數追蹤) - 核心邏輯 (手動時間軸版)
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 元素選取 ---
    const yearsSlider = document.getElementById('years-slider');
    const btnReset = document.getElementById('btn-reset');
    
    const yearsAgoVal = document.getElementById('years-ago-val');
    const dadAgeVal = document.getElementById('dad-age');
    const jieAgeVal = document.getElementById('jie-age');
    
    const dadBar = document.getElementById('dad-bar');
    const jieSegments = document.getElementById('jie-segments');
    const diffBracket = document.getElementById('diff-bracket');
    const multiplierLabel = document.getElementById('multiplier-label');
    
    const resultBox = document.getElementById('result-box');
    const guideBox = document.getElementById('guide-box');

    // --- 初始狀態 ---
    let state = {
        nowDad: 37,
        nowJie: 12,
        yearsAgo: 0,
        scale: 10 // 每歲 10px
    };

    // --- 渲染函式 ---
    function render() {
        const jieAge = state.nowJie - state.yearsAgo;
        const dadAge = state.nowDad - state.yearsAgo;
        const multiplier = (dadAge / jieAge).toFixed(1);

        // 更新數據
        yearsAgoVal.textContent = state.yearsAgo;
        dadAgeVal.textContent = dadAge;
        jieAgeVal.textContent = jieAge;

        // 更新長條高度/寬度
        gsap.to(dadBar, { width: dadAge * state.scale, duration: 0.3 });
        
        // 更新小傑線段 (基準量)
        const jieWidth = jieAge * state.scale;
        jieSegments.style.width = jieWidth + 'px';
        jieSegments.querySelector('.age-unit').style.width = '100%';

        // 更新差異括號 (跨過小傑的部分)
        const diffX = jieWidth;
        const diffW = (dadAge - jieAge) * state.scale;
        
        gsap.to(diffBracket, { 
            x: diffX + 60, // 考慮到 label 寬度
            width: diffW,
            duration: 0.3 
        });

        // 顯示倍數提示
        multiplierLabel.style.display = 'block';
        multiplierLabel.textContent = `目前約 ${multiplier} 倍`;

        // 判斷是否為答案 (對齊題目)
        if (state.yearsAgo == 7) {
            multiplierLabel.textContent = "剛好 6 倍！🎉";
            multiplierLabel.style.background = "#10b981";
            showResult();
        } else {
            multiplierLabel.style.background = "var(--accent)";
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
    yearsSlider.addEventListener('input', (e) => {
        state.yearsAgo = parseInt(e.target.value);
        render();
    });

    btnReset.addEventListener('click', () => {
        state.yearsAgo = 0;
        yearsSlider.value = 0;
        render();
    });

    render();
});
