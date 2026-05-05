
let questions = [
  {question:"2+2?", options:["3","4","5","6"], answer:"4", subject:"Mathematics"},
  {question:"SI unit of force?", options:["Joule","Newton","Watt","Volt"], answer:"Newton", subject:"Physics"},
  {question:"H2O is?", options:["Salt","Water","Gas","Metal"], answer:"Water", subject:"Chemistry"}
];

let currentQ = 0;
let answers = {};
let reviewMarked = {};
let timeLeft = 180;
let timer;

function startExam(){
  document.getElementById("home").classList.add("hidden");
  document.getElementById("exam").classList.remove("hidden");
  loadQuestion();
  renderPalette();
  startTimer();
  document.documentElement.requestFullscreen();
}

function loadQuestion(){
  let q = questions[currentQ];
  document.getElementById("sectionTitle").innerText = q.subject;

  let html = `<h3>Q${currentQ+1}: ${q.question}</h3>`;
  q.options.forEach(opt=>{
    html+=`<label><input type="radio" name="q" value="${opt}" ${answers[currentQ]===opt?"checked":""}> ${opt}</label><br>`;
  });

  document.getElementById("questionBox").innerHTML = html;

  document.querySelectorAll("input").forEach(el=>{
    el.addEventListener("change", e=>{
      answers[currentQ]=e.target.value;
      renderPalette();
    });
  });
}

function nextQ(){ if(currentQ<questions.length-1){ currentQ++; loadQuestion(); }}
function prevQ(){ if(currentQ>0){ currentQ--; loadQuestion(); }}

function markReview(){
  reviewMarked[currentQ]=true;
  renderPalette();
}

function renderPalette(){
  let html="";
  questions.forEach((q,i)=>{
    let cls="not-answered";
    if(answers[i]) cls="answered";
    if(reviewMarked[i]) cls="review";
    html+=`<button class="${cls}" onclick="goTo(${i})">${i+1}</button>`;
  });
  document.getElementById("palette").innerHTML=html;
}

function goTo(i){ currentQ=i; loadQuestion(); }

function startTimer(){
  timer=setInterval(()=>{
    timeLeft--;
    document.getElementById("timer").innerText="Time: "+timeLeft+"s";
    if(timeLeft<=0) submitExam();
  },1000);
}

function submitExam(){
  clearInterval(timer);
  let score=0;
  questions.forEach((q,i)=>{
    if(answers[i]===q.answer) score++;
  });
  document.getElementById("exam").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");
  document.getElementById("score").innerText="Score: "+score+"/"+questions.length;
}

function showReview(){
  let html="";
  questions.forEach((q,i)=>{
    html+=`<p>Q${i+1}: ${q.question}<br>
    Your: ${answers[i]||"NA"} | Correct: ${q.answer}</p><hr>`;
  });
  document.getElementById("review").innerHTML=html;
  document.getElementById("review").classList.remove("hidden");
}

document.addEventListener("visibilitychange",()=>{
  if(document.hidden){
    alert("Tab switch detected!");
  }
});
