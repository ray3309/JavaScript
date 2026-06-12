// javascript에서도 id 속성을 가져와서 해당 DOM 주소를 참조 할수 있다.
// id 속성이 heading인 요소를 참조하는 변수
let title = document.getElementById("heading");

//onclick 이벤트 핸들러 등록
title.onclick = function() {
    // 클릭 이벤트가 발생했을 때 실행되는 코드
    console.log("제목이 클릭되었습니다!");

    title.style.color = "red"; // 제목의 색상을 빨간색으로 변경
}