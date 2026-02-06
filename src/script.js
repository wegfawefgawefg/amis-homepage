// Optional JavaScript code to control the marquee, like pausing on hover
const marqueeContent = document.getElementById('marquee-content');

marqueeContent.addEventListener('mouseover', () => {
    marqueeContent.style.animationPlayState = 'paused';
});

marqueeContent.addEventListener('mouseout', () => {
    marqueeContent.style.animationPlayState = 'running';
});


// Optional JavaScript code to control the bf-marquee, like pausing on hover
const bfMarqueeContent = document.getElementById('bf-marquee-content');

bfMarqueeContent.addEventListener('mouseover', () => {
    bfMarqueeContent.style.animationPlayState = 'paused';
});

bfMarqueeContent.addEventListener('mouseout', () => {
    bfMarqueeContent.style.animationPlayState = 'running';
});
