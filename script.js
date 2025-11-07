window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  if(pre) pre.style.display = 'none';
});


const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('nav a');

function showPage(idToShow){
  pages.forEach(p => p.classList.remove('active'));
  document.getElementById(idToShow).classList.add('active');
  navLinks.forEach(a => a.classList.remove('active'));
  if(idToShow === 'home') document.getElementById('homeLink').classList.add('active');
  if(idToShow === 'roadmap') document.getElementById('roadmapLink').classList.add('active');
  if(idToShow === 'journey') document.getElementById('journeyLink').classList.add('active');
}

document.getElementById('homeLink').addEventListener('click', e => { e.preventDefault(); showPage('home'); });
document.getElementById('roadmapLink').addEventListener('click', e => { e.preventDefault(); showPage('roadmap'); });
document.getElementById('journeyLink').addEventListener('click', e => { e.preventDefault(); showPage('journey'); });

const careerForm = document.getElementById('careerForm');
careerForm.addEventListener('submit', function(e){
  e.preventDefault();

  const discipline = document.getElementById('discipline').value;
  const year = document.getElementById('year').value;
  const cgpa = parseFloat(document.getElementById('cgpa').value) || 7.0;
  const domain = document.getElementById('domain').value;
  const lifestyle = document.getElementById('lifestyle').value;
  const aspirations = document.getElementById('aspirations').value || '';

  const checked = Array.from(document.querySelectorAll('.checkboxes input[type=checkbox]:checked'))
    .map(c => c.value);

  let ljri = Math.round(Math.min(95, cgpa * 10 + checked.length * 3));
  let feedback = "Good foundation; enhance Odia Business Communication for local growth.";

  if(discipline === 'Mechanical' && !checked.includes('AutoCAD')){
    feedback = "CRITICAL GAP: Missing AutoCAD skill for core roles.";
    ljri = Math.max(10, ljri - 20);
  } else if(discipline === 'CSE/IT' && checked.includes('ML/AI')){
    feedback = "Excellent readiness for local software and AI internships.";
    ljri = Math.min(100, ljri + 5);
  } else if(discipline === 'Electrical' && checked.includes('Soft Skills') && cgpa >= 7.5){
    feedback = "Strong PSU potential with soft skill advantage.";
    ljri = Math.min(100, ljri + 8);
  }

  document.getElementById('ljriCircle').textContent = ljri + "%";
  document.getElementById('ljriFeedback').textContent = feedback;

 
  const internList = document.getElementById('internList');
  internList.innerHTML = '';

  
  const matches = [];
  if(discipline === 'Mechanical'){
    matches.push({name:'Odisha Steel Corp', badge:'High Match'});
    matches.push({name:'Local Foundry Ltd', badge:'Good Match'});
    matches.push({name:'Auto Parts Co', badge:'Moderate Match'});
  } else if(discipline === 'CSE/IT'){
    matches.push({name:'Odia Tech Innovations', badge: 'High Match'});
    matches.push({name:'TCS (Local Office)', badge:'Good Match'});
    matches.push({name:'StartUp X, Bhubaneswar', badge:'Moderate Match'});
  } else if(discipline === 'Electrical'){
    matches.push({name:'NALCO', badge:'High Match'});
    matches.push({name:'PSU Electric Works', badge:'Good Match'});
    matches.push({name:'Grid Solutions', badge:'Moderate Match'});
  } else { 
    matches.push({name:'ElectroSystems Ltd', badge:'High Match'});
    matches.push({name:'Comm Devices', badge:'Good Match'});
    matches.push({name:'Embedded Labs', badge:'Moderate Match'});
  }

  matches.forEach(m => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${m.name}</strong> — <span class="tag">${m.badge}</span>`;
    internList.appendChild(li);
  });


  const remList = document.getElementById('remediationList');
  remList.innerHTML = '';
  const techSkill = (discipline === 'Mechanical') ? 'AutoCAD' : (discipline === 'CSE/IT' ? 'ML/AI' : 'Relevant Domain Tool');
  const recs = [
    `Learn missing technical skill (${techSkill}).`,
    'Take one soft skill course (Leadership Basics).',
    'Complete "Odia Business Communication Module".'
  ];
  recs.forEach(r => {
    const li = document.createElement('li');
    li.textContent = r;
    remList.appendChild(li);
  });

 
  showPage('roadmap');
});

const optimizeBtn = document.getElementById('optimizeBtn');
optimizeBtn.addEventListener('click', () => {
  const progress = document.getElementById('progress');
  progress.style.width = '0%';
  let w = 0;
  const t = setInterval(() => {
    if(w >= 100){ clearInterval(t); }
    else { w += 10; progress.style.width = w + '%'; }
  }, 200);
});


const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotWindow = document.getElementById('chatbotWindow');
const chatClose = document.getElementById('chatClose');
const chatbotSend = document.getElementById('chatbotSend');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotMessages = document.getElementById('chatbotMessages');

function openChat(){
  chatbotWindow.classList.add('active');
  chatbotWindow.setAttribute('aria-hidden','false');
}
function closeChat(){
  chatbotWindow.classList.remove('active');
  chatbotWindow.setAttribute('aria-hidden','true');
}

chatbotToggle.addEventListener('click', () => {
  if(chatbotWindow.classList.contains('active')) closeChat();
  else openChat();
});
chatClose.addEventListener('click', closeChat);


function appendMsg(role, text){
  const p = document.createElement('p');
  p.textContent = text;
  p.classList.add(role === 'user' ? 'user' : 'ai');
  chatbotMessages.appendChild(p);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}


function botResponse(message){
  const q = message.toLowerCase();
  if(q.includes('ljri') || q.includes('improve') || q.includes('improve ljri')){
    return "Focus on local internships, add one technical skill suggested in the roadmap, and complete the Odia Business Communication module to improve LJRI.";
  }
  if(q.includes('skill') || q.includes('suggest')){
    return "Suggested skill: AutoCAD for Mechanical, ML/AI for CSE. Also strengthen Soft Skills and communication.";
  }
  if(q.includes('resume') || q.includes('ats')){
    return "Improve ATS score by using keywords from job descriptions, quantifying achievements, and keeping a simple format.";
  }
  if(q.includes('mock') || q.includes('interview')){
    return "Start with common HR questions, then technical for your discipline. Practice with short timed answers.";
  }

  return "I may not understand fully — try asking: 'How to improve LJRI?', 'Suggest one new skill', or 'How to optimize resume?'.";
}


function sendChat(){
  const text = chatbotInput.value.trim();
  if(!text) return;
  appendMsg('user', 'You: ' + text);
  chatbotInput.value = '';
  
  appendMsg('ai', 'AI: ...thinking');
  setTimeout(() => {
   
    const msgs = chatbotMessages.querySelectorAll('p');
    const last = msgs[msgs.length - 1];
    if(last && last.textContent.includes('...thinking')) last.remove();
    appendMsg('ai', 'AI: ' + botResponse(text));
  }, 600);
}

chatbotSend.addEventListener('click', sendChat);
chatbotInput.addEventListener('keypress', (e) => {
  if(e.key === 'Enter') sendChat();
});


window.addEventListener('resize', () => {
  
  if(window.innerHeight < 420 && chatbotWindow.classList.contains('active')){
    closeChat();
  }
});
function showPage(idToShow){
  pages.forEach(p => p.classList.remove('active'));
  document.getElementById(idToShow).classList.add('active');
  navLinks.forEach(a => a.classList.remove('active'));
  if(idToShow === 'home') document.getElementById('homeLink').classList.add('active');
  if(idToShow === 'roadmap') document.getElementById('roadmapLink').classList.add('active');
  if(idToShow === 'journey') document.getElementById('journeyLink').classList.add('active');
}

