const QUESTIONS = [
  {
    subject: "カレーパンマン",
    image: "images/img2.jpg",
    nickname: "ウネウネ口ひげクラゲ",
    description: "中央の丸い鼻の下に大きく波打つ口元があり、下に向かって伸びる4本の線が足のように見える生き物です。"
  },
  {
    subject: "ドラえもん",
    image: "images/img5.jpg",
    nickname: "フードかぶりヒゲ坊や",
    description: "ずんぐりした人型に、顔を囲う二重の輪郭と丸い鼻、左右3本ずつのヒゲが描かれたキャラクターです。"
  },
  {
    subject: "ミッキーマウス",
    image: "images/img6.jpg",
    nickname: "デカ耳まるヒゲくん",
    description: "頭の上に並んだ2つの大きな丸い耳の下に、二重の輪郭で囲まれたヒゲと鼻のある丸顔が収まったキャラクターです。"
  },
  {
    subject: "しょくぱんまん",
    image: "images/img3.jpg",
    nickname: "にこやかタコパン",
    description: "山型食パンのように膨らんだ頭ににっこりとした笑顔があり、下へ広がる線状の足と横の波状パーツが組み合わさったキャラクターです。"
  },
  {
    subject: "ガチャピン",
    image: "images/img1.jpg",
    nickname: "虚無のツギハギくん",
    description: "ドラえもんと同じずんぐりした人型シルエットに、縫い目のような胴体の線とどこか疲れた四角い目が特徴のキャラクターです。"
  },
  {
    subject: "スフィンクス",
    image: "images/img4.jpg",
    nickname: "困り眉ダックス魚（ぎょ）",
    description: "大きな垂れ耳と少し困ったような表情の胴長ボディに、魚の尾びれのようなパーツが合わさったユニークな生き物です。"
  },
  {
    subject: "ミャクミャク",
    image: "images/img7.jpg",
    nickname: "増殖スマイル四つ目ちゃん",
    description: "胴体の中央と頭の上・左右に合わせて4つの目玉が並び、棒状の手足を広げて満面の笑みを浮かべる生き物です。"
  }
];

const DURATION_MS = 10000;
const RING_LENGTH = 213.6;

let index = 0;
let rafId = null;
let descTimerId = null;
let startTime = 0;

function scrollTopSafe() {
  try {
    window.scrollTo(0, 0);
  } catch (_) {}
}

document.addEventListener("DOMContentLoaded", () => {
  const el = {
    coverArea: document.getElementById("coverArea"),
    quizArea: document.getElementById("quizArea"),
    startQuizBtn: document.getElementById("startQuizBtn"),
    progress: document.getElementById("progress"),
    prompt: document.getElementById("prompt"),
    artwork: document.getElementById("artwork"),
    timerArea: document.getElementById("timerArea"),
    ringProgress: document.getElementById("ringProgress"),
    countdownText: document.getElementById("countdownText"),
    answerArea: document.getElementById("answerArea"),
    nicknameBox: document.getElementById("nicknameBox"),
    nickname: document.getElementById("nickname"),
    description: document.getElementById("description"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    skipBtn: document.getElementById("skipBtn"),
    restartBtn: document.getElementById("restartBtn")
  };

  function clearTimers() {
    if (rafId) cancelAnimationFrame(rafId);
    if (descTimerId) clearTimeout(descTimerId);
    rafId = null;
    descTimerId = null;
  }

  function revealAnswer() {
    clearTimers();
    el.timerArea.classList.add("hidden");
    el.answerArea.classList.remove("hidden");
    el.nicknameBox.classList.remove("show");
    el.description.classList.remove("show");

    requestAnimationFrame(() => {
      el.nicknameBox.classList.add("show");
      descTimerId = setTimeout(() => {
        el.description.classList.add("show");
      }, 650);
    });
  }

  function tick(now) {
    const elapsed = now - startTime;
    const remainingMs = Math.max(0, DURATION_MS - elapsed);
    const progress = Math.min(1, elapsed / DURATION_MS);

    el.ringProgress.style.strokeDashoffset = String(RING_LENGTH * progress);
    el.countdownText.textContent = String(Math.max(1, Math.ceil(remainingMs / 1000)));

    if (elapsed >= DURATION_MS) {
      revealAnswer();
      return;
    }
    rafId = requestAnimationFrame(tick);
  }

  function renderQuestion() {
    clearTimers();
    const q = QUESTIONS[index];

    el.progress.textContent = `${index + 1} / ${QUESTIONS.length}`;
    el.prompt.innerHTML = `<span class="subject-badge"><strong>${q.subject}</strong><br>を描きました</span><br>どんなニックネームを提案されたでしょう？`;
    el.artwork.src = q.image;
    el.artwork.alt = `${q.subject}のイラスト`;

    el.nickname.textContent = q.nickname;
    el.description.textContent = q.description;

    el.answerArea.classList.add("hidden");
    el.nicknameBox.classList.remove("show");
    el.description.classList.remove("show");
    el.timerArea.classList.remove("hidden");

    el.ringProgress.style.strokeDashoffset = "0";
    el.countdownText.textContent = "10";

    el.prevBtn.disabled = index === 0;
    el.nextBtn.textContent = index === QUESTIONS.length - 1 ? "最初に戻る" : "次へ";

    scrollTopSafe();

    startTime = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  function showCover() {
    clearTimers();
    el.quizArea.classList.add("hidden");
    el.coverArea.classList.remove("hidden");
    scrollTopSafe();
  }

  if (el.startQuizBtn) {
    el.startQuizBtn.addEventListener("click", () => {
      index = 0;
      el.coverArea.classList.add("hidden");
      el.quizArea.classList.remove("hidden");
      renderQuestion();
    });
  }

  if (el.skipBtn) el.skipBtn.addEventListener("click", revealAnswer);
  if (el.prevBtn) {
    el.prevBtn.addEventListener("click", () => {
      if (index > 0) {
        index -= 1;
        renderQuestion();
      }
    });
  }
  if (el.nextBtn) {
    el.nextBtn.addEventListener("click", () => {
      index = index < QUESTIONS.length - 1 ? index + 1 : 0;
      renderQuestion();
    });
  }
  if (el.restartBtn) el.restartBtn.addEventListener("click", showCover);
});
```[cite: 3]

もし「カレーパンマン（1問目）だけ `を描きました` にして、2問目以降は `を真面目に描きました` に残したい」という場合は、そこだけ条件分岐を入れれば対応できます。
