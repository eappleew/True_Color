// 1. 적록색약 데이터 (파일 이름 정확히 맞춘 상태 유지)
const testData = [
  { img: "images/적녹색약 테스트 1.jpg", ans: "5" },
  { img: "images/적녹색약 테스트 2.jpg", ans: "25" },
  { img: "images/적녹색약 테스트 3.jpg", ans: "2" },
  { img: "images/적녹색약 테스트 4.jpg", ans: "주전자" },
  { img: "images/적녹색약 테스트 5.jpg", ans: "7" },
  { img: "images/적녹색약 테스트 6.jpg", ans: "29" },
  { img: "images/적녹색약 테스트 7.jpg", ans: "16" },
  { img: "images/적녹색약 테스트 8.jpg", ans: "74" },
  { img: "images/적녹색약 테스트 9.jpg", ans: "45" },
  { img: "images/적녹색약 테스트 10.jpg", ans: "8" },
];

let currentStep = 0;
let wrongCount = 0;

// DOM 요소 가져오기
const homeContainer = document.getElementById("home-container");
const quizContainer = document.getElementById("quiz-container");
const resultContainer = document.getElementById("result-container");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");

const imgElement = document.getElementById("test-img");
const inputElement = document.getElementById("answer-input");
const progressElement = document.getElementById("progress");
const resultText = document.getElementById("result-text");

// 시작 버튼 클릭 시
startBtn.addEventListener("click", () => {
  currentStep = 0;
  wrongCount = 0;
  homeContainer.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  loadQuestion();
});

function loadQuestion() {
  if (currentStep < testData.length) {
    imgElement.onerror = function () {
      this.src =
        "https://via.placeholder.com/250/f4f4f4/ff0000?text=Image+Not+Found";
    };
    imgElement.src = testData[currentStep].img;
    progressElement.innerText = `문제 ${currentStep + 1} / ${testData.length}`;
    inputElement.value = "";
    inputElement.focus();
  } else {
    showResult();
  }
}

// 이 함수가 수정되었습니다.
function checkAnswer() {
  const userAnswer = inputElement.value.trim();

  if (userAnswer === "") {
    alert("정답을 입력해주세요! (아무것도 안 보이면 '없음'을 입력하세요)");
    return;
  }

  // 사용자의 입력값과 데이터의 정답에서 '모든 공백'을 지우고 비교합니다.
  const processedUserAnswer = userAnswer.replace(/\s+/g, "");
  const processedCorrectAnswer = testData[currentStep].ans.replace(/\s+/g, "");

  if (processedUserAnswer !== processedCorrectAnswer) {
    wrongCount++;
  }

  currentStep++;
  loadQuestion();
}

function showResult() {
  quizContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");

  const totalQuestions = testData.length;
  const errorRate = Math.round((wrongCount / totalQuestions) * 100);

  let statusMsg = "";
  let statusColor = "";
  let adMsg = ""; // 확장 프로그램 홍보 멘트

  if (wrongCount <= 1) {
    statusMsg = "정상 범위입니다.";
    statusColor = "#27ae60";
    adMsg =
      "현재 색각은 정상이지만, 눈의 피로를 덜고 싶다면 True Color를 사용해보세요!";
  } else if (wrongCount === 2) {
    statusMsg = `⚠️ 적록색약 의심 (경고)`;
    statusColor = "#f39c12";
    adMsg =
      "색 구분이 헷갈리실 때가 있군요. <strong>True Color 확장 프로그램</strong>이 큰 도움이 될 수 있습니다!";
  } else {
    statusMsg = `🚨 적록색약 가능성 높음`;
    statusColor = "#e74c3c";
    adMsg =
      "웹서핑 중 색상 구별이 불편하셨나요? <strong>True Color 확장 프로그램</strong>을 설치하고 새로운 인터넷 환경을 경험해보세요.";
  }

  resultText.innerHTML = `
        <h3 style="color: ${statusColor}; margin-bottom: 10px;">${statusMsg}</h3>
        <p style="color: #0b5394; font-weight: bold; margin-bottom: 20px;">${adMsg}</p>
        <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; text-align: left; line-height: 1.8;">
            <p style="margin: 0;">진행한 검사: <strong>적록색약 검사</strong></p>
            <p style="margin: 0;">틀린 문제: <strong>${wrongCount}개</strong> / 총 ${totalQuestions}개</p>
        </div>
        <p style="font-size: 0.85rem; color: #7f8c8d; margin-top: 15px;">* 이 결과는 웹용 간이 검사이며, 정확한 진단은 반드시 안과 전문의와 상담하세요.</p>
    `;
}

nextBtn.addEventListener("click", checkAnswer);
inputElement.addEventListener("keypress", (e) => {
  if (e.key === "Enter") checkAnswer();
});
