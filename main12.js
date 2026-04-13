/**
 * 平均問題 (群體合併) - 核心邏輯
 */

document.addEventListener('DOMContentLoaded', () => {
    const btnMerge = document.getElementById('btn-merge');
    const btnReset = document.getElementById('btn-reset');
    
    const finalAvgVal = document.getElementById('final-avg');
    const totalAvgLine = document.getElementById('total-avg-line');
    const resultBox = document.getElementById('result-box');
    
    const barsA = [
        document.getElementById('bar-a1'),
        document.getElementById('bar-a2'),
        document.getElementById('bar-a3')
    ];
    const barsB = [
        document.getElementById('bar-b1'),
        document.getElementById('bar-b2')
    ];

    const state = {
        avgA: 83,
        avgB: 88,
        totalAvg: 85,
        scale: 2 // 1分 = 2px
    };

    function startMerge() {
        // 顯示平均線
        totalAvgLine.style.display = 'block';
        gsap.fromTo(totalAvgLine, 
            { bottom: 0, opacity: 0 }, 
            { bottom: state.totalAvg * state.scale, opacity: 1, duration: 1, ease: "power2.out" }
        );

        // 漸變條的高度到平均值 (模擬截長補短)
        [...barsA, ...barsB].forEach(bar => {
            gsap.to(bar, { 
                height: state.totalAvg * state.scale, 
                duration: 1, 
                backgroundColor: "#f59e0b",
                ease: "power2.inOut" 
            });
        });

        // 更新數據
        setTimeout(() => {
            finalAvgVal.textContent = state.totalAvg;
            showResult();
        }, 500);
    }

    function reset() {
        totalAvgLine.style.display = 'none';
        finalAvgVal.textContent = "？";
        resultBox.classList.add('hidden');

        barsA.forEach(bar => {
            gsap.to(bar, { height: state.avgA * state.scale, backgroundColor: "#6366f1", duration: 0.5 });
        });
        barsB.forEach(bar => {
            gsap.to(bar, { height: state.avgB * state.scale, backgroundColor: "#10b981", duration: 0.5 });
        });
    }

    function showResult() {
        resultBox.classList.remove('hidden');
        gsap.fromTo(resultBox, 
            { y: 20, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 0.5 }
        );
    }

    btnMerge.addEventListener('click', startMerge);
    btnReset.addEventListener('click', reset);
});
