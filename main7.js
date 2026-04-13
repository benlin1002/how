/**
 * 年齡問題 (二) - 5倍線段圖邏輯
 */

document.addEventListener('DOMContentLoaded', () => {
    const diffIndicator = document.getElementById('diff-indicator');
    const brotherSegments = document.getElementById('brother-segments');
    
    function positionDifference() {
        const unitWidth = 42; // age-unit(40) + gap(2)
        const offset = unitWidth; // 1倍的位置
        const diffUnits = 4; // 5 - 1
        
        // 取得軌道相對於舞台的位置
        const rect = brotherSegments.getBoundingClientRect();
        const stageRect = document.getElementById('segment-stage').getBoundingClientRect();
        
        const relativeLeft = rect.left - stageRect.left;
        
        diffIndicator.style.left = (relativeLeft + offset) + 'px';
        diffIndicator.style.width = (diffUnits * unitWidth - 2) + 'px'; // 減去最後一個間距
    }

    // 初始排列
    setTimeout(positionDifference, 100);
    window.addEventListener('resize', positionDifference);

    // 簡單的小動畫：進入時線段依序出現
    gsap.from(".age-unit", {
        scale: 0,
        opacity: 0,
        duration: 0.3,
        stagger: 0.1,
        ease: "back.out(1.7)"
    });

    gsap.from("#diff-indicator", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay: 0.8,
        ease: "power2.out"
    });
});
