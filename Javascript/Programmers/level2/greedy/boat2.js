/**
    - 보트에는 한 사람당 2명씩만 탈 수 있음
        > 무게가 많이 나가는 사람과 적은 사람을 매핑하는 게 효율적일까?
        > 어짜피 혼자 타야 하는 사람이 있다면? => 어쩔 수 없는 것.
    - 최소 보트 갯수 리턴
        
    
    1. people을 오름차순으로 정렬
    2. index, total을 정의한다.
    3. people을 pop하며 index가 가르키는 사람과 매칭가능하면 total++
        > 이때 index도 ++
        > 매칭 가능 안하면 total++ 
    4. index가 가르키는 값과 people 마지막이 같으면 종료
*/
function solution(people, limit) {
  people.sort((a, b) => a - b);
  let index = 0;
  let total = 0;

  while (people.length > index + 1) {
    const weight = people.pop() + people[index];
    if (weight <= limit) {
      index++;
    }
    total++;
  }

  return total + (people.length - index);
}
