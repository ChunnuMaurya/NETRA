
//========================
// clock
//========================

function updateClock()
{
    const clock = document.getElementById("clock");

    if(clock)
    {
        clock.textContent = new Date().toLocaleTimeString();

    }
}

updateClock();
setInterval(updateClock,1000);
document.querySelectorAll('.rstatus-card, .panel').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--y', `${e.clientY - rect.top}px`);
  });
});