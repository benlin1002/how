/**
 * 年齡問題 (三) - 7倍線段圖邏輯
 */

document.addEventListener('DOMContentLoaded', () => {
    const diffIndicator = document.getElementById('diff-indicator');
    const brotherSegments = document.getElementById('brother-segments');
    
    function positionDifference() {
        const unitWidth = 42; 
        const offset = unitWidth; 
        const diffUnits = 6; // 7 - 1
        
        const rect = brotherSegments.getBoundingClientRect();
        const stageRect = document.getElementById('segment-stage').getBoundingClientRect();
        
        const relativeLeft = rect.left - stageRect.left;
        
        diffIndicator.style.left = (relativeLeft + offset) + 'px';
        diffIndicator.style.width = (diffUnits * unitWidth - 2) + 'px';
    }

    setTimeout(positionDifference, 100);
    window.addEventListener('resize', positionDifference);

    gsap.from(".age-unit", {
        scale: 0,
        opacity: 0,
        duration: 0.2,
        stagger: 0.08,
        ease: "back.out(1.2)"
    });

    gsap.from("#diff-indicator", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay: 1.0,
        ease: "power2.out"
    });
});
