function add(num1, num2) {
  const total = num1 + num2;
  console.log(num1, num2, total);
}
add(10);
function add1(num1, num2 = 0) {
  const total = num1 + num2;
  console.log(num1, num2, total);
}
add1(10);
// ...

function fullname(first, last = "") {
  const name = first + " " + last;
}
fullname("kamruzzaman");
