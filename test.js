// 생성자 함수 : 상품 객체를 생성해보자

function Item(title, price) {
  // this = {};

  this.title = title;
  this.price = price;
  this.showPrice = function () {
    console.log(`가격은 ${price}원 입니다.`);
  };

  // return this;
}

let n = "name";
let a = "age";

const user = {
  [n]: "Mike",
  [a]: 30,
  [1 + 4]: 5,
};

console.log(user);

function makeObj(key, val) {
  return {
    [key]: val,
  };
}

//  const obj = makeObj("나이", "33");
const obj = makeObj("성별", "male");

console.log(obj);

const user1 = {
  name: "Mike",
  age: 30,
};

const user2 = Object.assign({}, user1);
user2.name = "Tom";

console.log(user1);
console.log(user2);

const result1 = Object.keys(user1);

console.log(result1);

const result2 = Object.values(user1);

console.log(result2);

const result3 = Object.entries(user1);

console.log(result3);

let arr = [
  ["mon", "월"],
  ["tue", "화"],
];

const result4 = Object.fromEntries(arr);

console.log(result4);

//  다른 개발자가 만들어 놓은 객체
const user3 = {
  name: "Mike",
  age: 30,
};

// 내가 작업
// user3.showName = function() {};

const showName = Symbol("show name"); // Symbol은 절대 겹치지 않는 고유한 식별자를 만들 때 사용
user3[showName] = function () {
  console.log(this.name);
};

user3[showName]();

// 사용자가 접속하면 보내는 메세지
for (let key in user3) {
  console.log(`His ${key} is ${user3[key]}`); // Symbol은 for in 문에 나오지 않음
}

let list = [
  "01. 들어가며",
  "02. JS의 역사",
  "03. JS의 특징",
  "04. 변수와 자료형",
  "05. 함수",
];

let newList = [];

for (let i = 0; i < list.length; i++) {
  newList.push(list[i].slice(4));
}

console.log(newList);

// 금칙어 필터링

function hasCola(str) {
  if (str.indexOf("콜라") > -1) {
    console.log("금칙어가 있습니다.");
  } else {
    console.log("통과");
  }
}

hasCola("나는 콜라가 좋아");
hasCola("나는 사이다가 좋아");
hasCola("콜라");

function hasCola1(str) {
  if (str.includes("콜라")) {
    console.log("금칙어가 있습니다.");
  } else {
    console.log("통과");
  }
}

hasCola1("나는 콜라가 좋아");
hasCola1("나는 사이다가 좋아");
hasCola1("콜라");

// arr.map() : 배열 내의 모든 요소 각각에 대하여 주어진 함수를 호출한 결과를 모아 새로운 배열을 반환

let userList = [
  { name: "Mike", age: 30 },
  { name: "Tom", age: 10 },
  { name: "Jane", age: 20 },
];

let newUserList = userList.map((user, index) => {
  return Object.assign({}, user, {
    id: index + 1,
    isAdult: user.age > 19,
  });
});

console.log(userList);
console.log(newUserList);

// arr.reduce() : 배열의 각 요소에 대해 주어진 리듀서 함수를 실행하고 하나의 결과값을 반환
// acc : 누적값, cur : 현재값, 0 : 초깃값

let numList = [1, 2, 3, 4, 5];
let sum = numList.reduce((acc, cur) => acc + cur, 0);
console.log(sum);

let userList1 = [
  { name: "Mike", age: 30 },
  { name: "Tom", age: 10 },
  { name: "Jane", age: 20 },
];

let result = userList1.reduce((acc, cur) => {
  if (cur.age > 19) {
    acc.push(cur.name);
  }
  return acc;
}, []);

console.log(result);

let result5 = userList1.reduce((acc, cur) => {
  return (acc += cur.age);
}, 0);

console.log(result5);

let result6 = userList1.reduce((acc, cur) => {
  if (cur.name.length === 3) {
    acc.push(cur.name);
  }
  return acc;
}, []);

console.log(result6);

// 나머지 매개변수

function add(...numbers) {
  let result = numbers.reduce((acc, cur) => acc + cur, 0);
  console.log(result);
}

add(1, 2);
add(1, 2, 3, 4, 5);
add(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

function User(name, age, ...skills) {
  this.name = name;
  this.age = age;
  this.skills = skills;
}

const user4 = new User("Mike", 30, "html", "css");
const user5 = new User("Tom", 20, "JS", "React");
const user6 = new User("Mike", 30, "English");

console.log(user4);
console.log(user5);
console.log(user6);

// 전개 구문
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

// arr2.reverse().forEach((num) => {
//   arr1.unshift(num);
// });

arr1 = [...arr2, ...arr1];

console.log(arr1);

let user7 = { name: "Mike" };
let info = { age: 30 };
let fe = ["JS", "React"];
let lang = ["Korean", "English"];

// user8 = Object.assign({}, user7, info, {
//   skills: [],
// });

// fe.forEach((item) => {
//   user8.skills.push(item);
// });

// lang.forEach((item) => {
//   user8.skills.push(item);
// });

user8 = {
  ...user7,
  ...info,
  skills: [...fe, ...lang],
};

console.log(user8);

// 클로저
function makeCounter() {
  let num = 0; // 은닉화

  return function () {
    return num++;
  };
}

let counter = makeCounter();

console.log(counter());
console.log(counter());
console.log(counter());

// call, apply, bind

const user9 = {
  name: "Mike",
  showName: function () {
    console.log(`hello, ${this.name}`);
  },
};

user9.showName();

let fn = user9.showName;

fn.call(user9); // this를 특정 객체에 묶어서 호출
fn.apply(user9); // this를 특정 객체에 묶어서 호출

let boundFn = fn.bind(user9); // this를 특정 객체에 묶어서 새로운 함수 생성
boundFn();

// 상속, 프로토타입

const car = {
  wheels: 4,
  drive() {
    console.log("drive..");
  },
};

const bmw = {
  color: "red",
  navigation: 1,
};

bmw.__proto__ = car; // bmw는 car를 상속 받음

const x5 = {
  color: "black",
  name: "x5",
};

x5.__proto__ = bmw; // x5는 bmw를 상속 받음

const Bmw = function (color) {
  this.color = color;
};

Bmw.prototype.wheels = 4;
Bmw.prototype.drive = function () {
  console.log("drive..");
};
Bmw.prototype.navigation = 1;
Bmw.prototype.stop = function () {
  console.log("stop!!");
};

const x6 = new Bmw("red");
const z4 = new Bmw("blue");

// Class
const User1 = function (name, age) {
  this.name = name;
  this.age = age;
  // this.showName = function () {
  //   console.log(this.name); // 생성자 함수에 메서드를 넣으면 메모리 낭비
  // };
};

User1.prototype.showName = function () {
  console.log(this.name); // prototype에 메서드를 넣으면 메모리 절약
};

const mike = new User1("Mike", 30);

class User2 {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  showName() {
    console.log(this.name);
  }
}

const tom = new User2("Tom", 20);

// extends : 상속
class Car1 {
  constructor(color) {
    this.color = color;
    this.wheels = 4;
  }
  drive() {
    console.log("drive..");
  }
  stop() {
    console.log("stop!!");
  }
}

class Bmw1 extends Car1 {
  // 자동으로 부모의 constructor를 호출해줌
  // constructor(...args) {
  //   super(...args);
  // }
  park() {
    console.log("park!!");
  }
}

const z4_1 = new Bmw1("blue");

// 메소드 오버라이딩(method overriding : 상속받은 메서드를 재정의 하는 것)

class Car2 {
  constructor(color) {
    this.color = color;
    this.wheels = 4;
  }
  drive() {
    console.log("drive..");
  }
  stop() {
    console.log("stop!!");
  }
}

class Bmw2 extends Car2 {
  park() {
    console.log("park!!");
  }
  stop() {
    super.stop(); // 부모의 stop() 메서드 호출
    console.log("OFF!!");
  }
}

const z4_2 = new Bmw2("blue");

// 오버라이딩 예제
class Car3 {
  constructor(color) {
    this.color = color;
    this.wheels = 4;
  }
  drive() {
    console.log("drive..");
  }
  stop() {
    console.log("stop!!");
  }
}

class Bmw3 extends Car3 {
  constructor(color) {
    super(color); // 부모의 constructor 호출
    this.navigation = 1;
  }
  park() {
    console.log("park!!");
  }
}

const z4_3 = new Bmw3("blue");

// 프로미스 (Promise)
// 1. state(상태) : pending(대기) -> fulfilled(이행) or rejected(실패)
// 2. producer(생산자) vs consumer(소비자)
//  - producer : promise를 만드는 순간 실행
//  - consumer : then, catch, finally로 값을 받아서 처리

const pr = new Promise((resolve, reject) => {
  setTimeout(() => {
    // resolve("ok");
    reject(new Error("err..."));
  }, 1000);
});

console.log("시작");
pr.then((result) => {
  console.log(result);
})
  .catch((err) => {
    console.log(err);
  })
  .finally(() => {
    console.log("끝");
  });

// 프로미스 체이닝
const f1 = () => {
  return new Promise((res, rej) => {
    setTimeout(() => res("1번 주문 완료"), 1000);
  });
};

const f2 = (message) => {
  return new Promise((res, rej) => {
    setTimeout(() => res(`${message} -> 2번 주문 완료`), 3000);
  });
};
const f3 = (message) => {
  return new Promise((res, rej) => {
    setTimeout(() => res(`${message} -> 3번 주문 완료`), 2000);
  });
};

// Promise.all : 모든 프로미스가 병렬적으로 다 끝날 때까지 기다림
console.time("x");
Promise.all([f1(), f2(), f3()]).then((res) => {
  console.log(res);
  console.timeEnd("x");
});

// Promise.race : 가장 빨리 끝나는 프로미스 하나만 리턴
console.time("x");
Promise.all([f1(), f2(), f3()]).then((res) => {
  console.log(res);
  console.timeEnd("x");
});

// console.log("시작");
// f1()
//   .then((res) => f2(res))
//   .then((res) => f3(res))
//   .then((res) => console.log(res))
//   .catch((err) => console.log(err))
//   .finally(() => console.log("끝"));

// async & await
// async : 함수 앞에 붙여주면 무조건 프로미스를 반환하는 함수가 됨
// await : async가 붙은 함수 안에서만 사용 가능, 프로미스가 처리될 때까지 기다림

const f4 = () => {
  return new Promise((res, rej) => {
    setTimeout(() => res("1번 주문 완료"), 1000);
  });
};

const f5 = (message) => {
  return new Promise((res, rej) => {
    setTimeout(() => res(`${message} -> 2번 주문 완료`), 3000);
  });
};
const f6 = (message) => {
  return new Promise((res, rej) => {
    setTimeout(() => res(`${message} -> 3번 주문 완료`), 2000);
  });
};

console.log("시작");
async function order() {
  try {
    const result1 = await f4();
    const result2 = await f5(result1);
    const result3 = await f6(result2);
    console.log(result3);
  } catch (e) {
    console.log(e);
  }
  console.log("끝");
}
order();
