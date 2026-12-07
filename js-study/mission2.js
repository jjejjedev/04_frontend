const name = "이수영";
const ageText = "17";
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;

// 회원: 이수영 / 나이: 17세 / 강좌: 수영기초 (토요일)
console.log(
  `회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일)`,
);

/**
 *
 */

const age = Number(ageText);
console.log(typeof ageText, typeof age);

let baseFee = 40000;
let ageGroup = "성인";

if (age >= 65) {
  ageGroup = "경로";
  baseFee = 30000;
} else if (age >= 20) {
  ageGroup = "성인";
  baseFee = 60000;
} else {
  ageGroup = "청소년";
  baseFee = 40000;
}

console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee}원`);

let fee = 0;
let isWeekend = "평일";

switch (day) {
  case "토":
  case "일":
    fee = baseFee + 5000 - (isMember ? (baseFee + 5000) * 0.1 : 0);
    isWeekend = "주말";
    break;
  default:
    fee = baseFee - (isMember ? baseFee * 0.1 : 0);
    isWeekend = "평일";
}

// 할인쿠폰 적용
fee -= isMember && hasCoupon ? 5000 : 0;
// 수영기초 주말반 , 회원 -> 월 수강료 35500원
console.log(
  `${course} ${isWeekend}반 ${isMember ? "회원" : "비회원"} 월 수강료 ${fee}원`,
);
