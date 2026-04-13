/**
 * 平均問題 (分段推算) - 核心邏輯
 */

document.addEventListener('DOMContentLoaded', () => {
    const m3Slider = document.getElementById('m3-slider');
    const btnReset = document.getElementById('btn-reset');
    
    const m3Val = document.getElementById('m3-val');
    const totalVal = document.getElementById('total-val');
    
    const barM3 = document.getElementById('bar-m3');
    const barM3Text = document.getElementById('bar-m3-text');
    
    const resultBox = document.getElementById('result-box');

    let state = {
        m1: 1.5,
        m2: 1.5,
        m3: 0,
        targetAvg: 1.4,
        scale: 100
    };

    function render() {
        const currentM3 = state.m3 / 100;
        const sum = state.m1 + state.m2 + currentM3;
        const currentAvg = (sum / 3).toFixed(2);

        m3Val.textContent = currentM3.toFixed(1);
        totalVal.textContent = sum.toFixed(1);
        barM3Text.textContent = currentM3.toFixed(1);

        gsap.to(barM3, { height: currentM3 * state.scale, duration: 0.3 });

        // 判讀是否達成三個月平均 1.4
        if (Math.abs(currentAvg - state.targetAvg) < 0.01) {
            showResult();
        } else {
            resultBox.classList.add('hidden');
        }
    }

    function showResult() {
        resultBox.classList.remove('hidden');
        gsap.fromTo(resultBox, 
            { scale: 0.9, opacity: 0 }, 
            { scale: 1, opacity: 1, duration: 0.4, ease: "back.out()"}
        );
    }

    m3Slider.addEventListener('input', (e) => {
        state.m3 = parseInt(e.target.value);
        render();
    });

    btnReset.addEventListener('click', () => {
        state.m3 = 0;
        m3Slider.value = 0;
        render();
    });

    render();
});
