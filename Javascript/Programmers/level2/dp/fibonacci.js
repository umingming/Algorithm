/**
    - f(n) = f(n-1) + f(n-2)
    - f(n) / 1234567
    
    1. fibonacci 함수를 정의한다.
        > 재귀함수로 하면 될 듯
*/
function solution(n) {
  const fibonacci = (n) => {
    if (n < 2) {
      return n;
    }

    return fibonacci(n - 1) + fibonacci(n - 2);
  };

  return fibonacci(n) % 1234567;
}
