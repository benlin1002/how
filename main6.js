/**
 * 年齡問題 (一) - 核心邏輯 (手動年份切換)
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 元素選取 ---
    const ageSlider = document.getElementById('age-slider');
    const btnReset = document.getElementById('btn-reset');
    
    const brotherAge = document.getElementById('brother-age');
    const wenAge = document.getElementById('wen-age');
    const brotherBar = document.getElementById('brother-bar');
    const wenBar = document.getElementById('wen-bar');

    // --- 數據資料 (哥哥, 小文, 倍數) ---
    const ageData = [
        [16, 4, 4],
        [18, 6, 3],
        [20, 8, 2.5],
        [22, 10, 2.2],
        [24, 12, 2]
    ];

    // --- 渲染函式 ---
    function render() {
        const idx = parseInt(ageSlider.value);
        const [b, w, r] = ageData[idx];

        // 更新看板
        brotherAge.textContent = b;
        wenAge.textContent = w;

        // 更新表格高亮
        for (let i = 0; i < 5; i++) {
            const colHeader = document.getElementById(`col-${i}`);
            if (i === idx) {
                colHeader.parentElement.parentElement.querySelectorAll(`td:nth-child(${i+2})`).forEach(td => {
                    td.classList.add('active-col');
                });
                colHeader.classList.add('active-col');
            } else {
                colHeader.parentElement.parentElement.querySelectorAll(`td:nth-child(${i+2})`).forEach(td => {
                    td.classList.remove('active-col');
                });
                colHeader.classList.remove('active-col');
            }
        }

        // 更新比例條 (基準為 20px 每歲)
        const scale = 15;
        gsap.to(brotherBar, { width: b * scale, duration: 0.4, ease: "power2.out" });
        gsap.to(wenBar, { width: w * scale, duration: 0.4, ease: "power2.out" });
    }

    // --- 事件監聽 ---
    ageSlider.addEventListener('input', render);

    btnReset.addEventListener('click', () => {
        ageSlider.value = 1;
        render();
    });

    render();
});
