/**
    - yellow = (m - 2) * (n - 2)
        > yellow = mn - 2(n + m - 2)
    - brown = m * n - yellow
        > m * n = brown + yello ? 
        > brown = mn - (mn - 2n - 2m + 2)
        > brwon = 2n + 2m -4
    - m >= n
    
    1. brown + yellow를 sqrt해 제곱근을 구하고 내림한 값을 기준으로 n의 최대값을 정의한다.
    2. n 만큼 반복하며 m을 찾는다.
*/
function solution(brown, yellow) {
  const total = brown + yellow;
  const nMax = Math.floor(Math.sqrt(total));

  for (let n = 1; n <= nMax; n++) {
    const m = total / n;
    if (Math.floor(m) != m) {
      continue;
    }

    if (2 * n + 2 * m - 4 == brown) {
      return [m, n];
    }
  }
}
