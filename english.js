
let words = [
  { en: "Dog", ru: "Собака", img: "https://cdn-icons-png.flaticon.com/512/616/616408.png" },
  { en: "Apple", ru: "Яблоко", img: "https://cdn-icons-png.flaticon.com/512/415/415733.png" },
  { en: "Car", ru: "Машина", img: "https://grizly.club/uploads/posts/2023-02/1676694830_grizly-club-p-klipart-mashinka-dlya-detei-23.png" },
  { en: "Cat", ru: "Кошка", img: "https://cdn-icons-png.flaticon.com/512/616/616430.png" },
  { en: "Banana", ru: "Банан", img: "https://papik.pro/uploads/posts/2022-01/1641327975_37-papik-pro-p-banan-vektornii-risunok-38.png" },
  { en: "Ball", ru: "Мяч", img: "https://i.pinimg.com/originals/9e/35/37/9e353730dd3d80c99c8f6000939d4fff.jpg" },
  { en: "Sun", ru: "Солнце", img: "https://cdn-icons-png.flaticon.com/512/869/869869.png" },
  { en: "Fish", ru: "Рыба", img: "https://img.freepik.com/premium-vector/cartoon-goldfish-isolated-white-background-vector-illustration_861724-20726.jpg" },
  { en: "Tree", ru: "Дерево", img: "https://img.freepik.com/premium-photo/big-tree-isolate-white-background_593294-28099.jpg" },
  { en: "Flower", ru: "Цветок", img: "https://img.freepik.com/premium-vector/vector-watercolor-painted-tulip-flower-hand-drawn-design-element-isolated-white-background_23785-7806.jpg" }
];

function shuffle(arr){
  return arr.sort(()=>Math.random()-0.5);
}

words = shuffle(words);

let current = 0;
let score = 0;
let time = 10;
let timer;

const question = document.getElementById("question");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const container = document.querySelector(".container");

function startTimer(){
  time = 10;
  clearInterval(timer);

  timer = setInterval(()=>{
    time--;
    timeEl.textContent = time;

    if(time <= 0){
      clearInterval(timer);
      next();
    }
  },1000);
}

function showQuestion(){
  let word = words[current];

  question.textContent = word.en;

  generateOptions(word);

  startTimer();
}

function generateOptions(correct){

  container.innerHTML = "";

  let options = [correct];

  while(options.length < 4){
    let r = words[Math.floor(Math.random()*words.length)];
    if(!options.includes(r)) options.push(r);
  }

  options = shuffle(options);

  options.forEach(opt => {

    let card = document.createElement("div");
    card.className = "answer-card";

    card.innerHTML = `
      <img src="${opt.img}">
      <div>${opt.ru}</div>
    `;

    card.onclick = () => check(opt, correct, card);

    container.appendChild(card);
  });
}

function check(selected, correct, card){

  if(selected.en === correct.en){
    score++;
    scoreEl.textContent = score;
    card.classList.add("correct");
  } else {
    card.classList.add("wrong");
  }

  setTimeout(next, 700);
}

function next(){
  current++;

  if(current >= words.length){
    question.textContent = "🎉 Game Over";
    container.innerHTML = "";
    return;
  }

  showQuestion();
}

showQuestion();