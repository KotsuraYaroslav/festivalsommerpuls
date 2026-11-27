const schedules = {
  fredag: [
    ['14:00', 'Dørene åpner', 'Velkommen til Sommerpuls', 'FESTIVALOMRÅDET'],
    ['16:30', 'MAYOT', 'Russisk trap og melodisk rap', 'ELVESCENEN'],
    ['18:30', 'OG Buda', 'En av stemmene i ny russisk rap', 'HOVEDSCENEN'],
    ['20:00', 'Big Baby Tape', 'Trap-hits fra Moskva', 'HOVEDSCENEN'],
    ['21:30', 'Gorilla Glue & Lil Nakur', 'Fredagens headlinere · Russian trap', 'HOVEDSCENEN']
  ],
  lordag: [
    ['14:00', 'Dørene åpner', 'Lørdag ved elva', 'FESTIVALOMRÅDET'],
    ['16:00', '21 Savage', 'Mørk trap fra Atlanta', 'ELVESCENEN'],
    ['18:15', 'Don Toliver', 'Melodisk hip-hop fra Houston', 'HOVEDSCENEN'],
    ['20:00', 'Playboi Carti', 'Eksperimentell trap', 'HOVEDSCENEN'],
    ['22:00', 'Travis Scott', 'Lørdagens store konsert', 'HOVEDSCENEN']
  ],
  sondag: [
    ['14:00', 'Dørene åpner', 'Søndagsro og sommerlyd', 'FESTIVALOMRÅDET'],
    ['16:00', 'Kizaru', 'Russisk hip-hop med internasjonal lyd', 'ELVESCENEN'],
    ['18:15', 'MORGENSHTERN', 'Store russiske rap-hits', 'HOVEDSCENEN'],
    ['20:45', 'FACE', 'Søndagens headliner', 'HOVEDSCENEN']
  ]
};

const scheduleList = document.querySelector('#schedule-list');
function showDay(day) {
  if (!scheduleList) return;

  scheduleList.innerHTML = schedules[day].map(([time, artist, detail, stage]) => `
    <article class="schedule-row">
      <time>${time}</time>
      <div><h3>${artist}</h3><p>${detail}</p></div>
      <span class="stage">${stage}</span>
      <span class="row-spark">✳</span>
    </article>
  `).join('');
}

document.querySelectorAll('.day-tab').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.day-tab').forEach(tab => {
      const selected = tab === button;
      tab.classList.toggle('active', selected);
    });
    showDay(button.dataset.day);
  });
});
showDay('fredag');
