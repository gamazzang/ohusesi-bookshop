/* 탭 메뉴 */
const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach((tab) => {
  const tabContentsHandler = () => {
    const targetTab = tab.dataset.tab;
    // tabs, contents 모두 비활성화
    tabs.forEach((tab) => tab.classList.remove("active"));
    contents.forEach((content) => content.classList.remove("active"));

    // 클릭한 탭 활성화
    tab.classList.add("active");
    document
      .querySelector(`[data-content='${targetTab}']`)
      .classList.add("active");
  };
  tab.addEventListener("click", tabContentsHandler);
});

/* 탭 메뉴 자세히보기 컨텐츠 모달 */
//const eventOpenBtn = document.querySelectorAll(".event-open");
//eventOpenBtn.forEach((btn) => {
//  const btnHandler = () => {
//    modal.showModal();
//  };
//  btn.addEventListener("click", btnHandler);
//});
