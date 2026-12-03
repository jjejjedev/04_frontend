// 호이스팅(Hoisting)
// var: 호이스팅 undefined
console.log(a);
var a = "전역변수";

// 2. let / const : 호이스팅되고 초기화 안됨
// console.log(bb); // ReferenceError: Cannot access 'bb' before initialization (TDZ)
let bb = 20;
console.log(bb); // 20

// 3. function : 함수 전체가 호이스팅 된다. 정상 실행
getData();
function getData() {
    console.log("Data...");
}

// 4. 화살표 함수(함수 표현식): 변수 규칙을 따름 → const라서 TDZ, 선언 전 호출 시 ReferenceError
const login = () => {
    console.log("로그인 성공");
};
login();

// 함수 Function

/** 
  function 함수명 (파라메터명, ...) 
  {

     return 반환값;
  }
*/
function getWeatherData() {
    const b = "오늘 날씨";
    if (true) {
        const c = "if문 내에서 선언된 변수";
        console.log(b);
        console.log(c);
    }
}

getWeatherData();

console.clear();
// 함수 파라메터
function add(a, b) {
    let sum = a + b;
    return sum; // return a + b;
}

let result = add(10, 20);
console.log(result);

console.log(add(5, 2));

//===========================================================
// 함수 표현식
console.clear();
const sub = function (a, b) {
    return a - b;
};

console.log("뺄셈 연산 : 함수 표현식", sub(10, 5));

// 화살표 함수 (Arrow Function)
console.clear();

const mul = (a, b) => a * b;
console.log("화살표 함수:", mul(5, 5));

// 기본값
console.clear();

function loginWithId(userId = "방문자") {
    console.log(userId, "로그인 성공했습니다.");
}
loginWithId("zack");
loginWithId();

function divide(a, b) {
    if (b === 0) return null;
    return a / b;
}

// 널 병합 연산자 ??
// () ?? () 왼쪽이 null 이면 오른쪽을 반환한다.
// console.log(divide(10, 2) ?? "0으로 나눌 수 없습니다.");
console.log(divide(10, 0) ?? "0으로 나눌 수 없습니다.");

// ================================================================
// 콜백 함수 (Callback Function)
// 함수를 파라메터로 전달하는 기능
console.clear();

function repeat(time, action) {
    for (let i = 0; i < time; i++)
        action(i);

}

// repeat(5, 함수)
repeat(5, (n) => console.log(`${n}번째 실행`));

function actionFunc(n) {
    console.log(`${n}번째 실행`);
}

//repeat(10, actionFunc);
// actionFunc(10);

// ==============================================
// 배열
console.clear();
const fruits = ["사과", "바나나"];
console.log(fruits);

fruits.push("포도"); // Array 에 마지막에 추가
console.log(fruits);
fruits.unshift("딸기"); // Array 맨 앞에 추가
console.log(fruits);
console.log(fruits.length, fruits[2], fruits.at(-1));
// indexOf("검색할 값") 없는 경우 -1이 리턴
console.log(fruits.indexOf("사과"));
console.log(fruits.indexOf("망고"));
console.log(fruits.includes("포도"));

// slice(from, to) : 특정 영역을 짤라서 새로운 배열(from, to-1)로 반환
const copyArray = fruits.slice(1, 3);
console.log(copyArray);

//==============================================================
// 객체
console.clear();

const user = {
    name: "유지혜",
    age: 30,
    skills: ["HTML", "JavaScript", "DB"]
};

// 값 -> JSON 문자열 변경 : stringity (직렬화 Serialize)
const jsonStr = JSON.stringify(user);
console.log(jsonStr);

//JSON 문자열 =>객체 (object) : parse (역직렬화 Deserialize)
const backObj = JSON.parse(jsonStr);
console.log(backObj.name, backObj.age, backObj.skills[1]);
return;


console.log(user.name, user.age, user.skills[0]);

// 없는 키 추가
user.email = "myleje@aaa.com";      // 추가
user.age = 28;                      // 수정
delete user.email;                  // 삭제

user.skills.push("TS");             // 객체의 배열 속성에 추가

console.log(user);

const products = [
    { name: "키보드", price: 3000, stock: 3 },
    { name: "마우스", price: 5000, stock: 0 },
    { name: "모니터", price: 12000, stock: 10 },
];

let total = 0;
const soldout = [];

for (const p of products) {
    total += p.price * p.stock;
    if (p.stock === 0) soldout.push(p.name);
}

console.log(`재고 금액 합계: ${total.toLocaleString()}원`);
console.log(`품절 상품 : ${soldout}`);

