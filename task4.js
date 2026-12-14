function makeCounter() {
  let count = 0;
  return function() {
    count++;
    console.log(count);
  };
}

const counter1 = makeCounter();
counter1();
counter1();

const counter2 = makeCounter();
counter2();