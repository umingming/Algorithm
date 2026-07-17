/**
    1. 문자열을 쪼개 brackets 배열에 담는다.
    2. queue 배열을 정의한다.
    3. brackets 배열을 pop하여 ) 면 queue에 담고,
        3-1. ( 면 queue를 pop한다.
        3-2. pop할 수 없으면 false
    4. pop이 끝났는데 queue에 값이 있으면 false
    5. 그 외는 true
*/
function solution(s) {
  const brackets = s.split("");
  const queue = [];

  while (brackets.length) {
    const bracket = brackets.pop();
    if (bracket === "(") {
      if (!queue.length) {
        return false;
      }
      queue.pop();
    } else {
      queue.push(bracket);
    }
  }

  if (queue.length) {
    return false;
  }

  return true;
}
