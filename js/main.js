import { BASE_URL } from "./api.js";
import {
  getServiceList,
  getService,
  createService,
  patchService,
  deleteService,
} from "./service/events.js";

/* 탭 메뉴 */
// const tabs = document.querySelectorAll(".tab");
// const contents = document.querySelectorAll(".tab-content");

// tabs.forEach((tab) => {
//   const tabContentsHandler = () => {
//     const targetTab = tab.dataset.tab;
//     // tabs, contents 모두 비활성화
//     tabs.forEach((tab) => tab.classList.remove("active"));
//     contents.forEach((content) => content.classList.remove("active"));

//     // 클릭한 탭 활성화
//     tab.classList.add("active");
//     document
//       .querySelector(`[data-content='${targetTab}']`)
//       .classList.add("active");
//   };
//   tab.addEventListener("click", tabContentsHandler);
// });

/* 에러 처리 */
async function runService() {
  try {
    const list = await getServiceList();
    console.log(list);
    const created = await createService({
      id: "class-3",
      category: "class",
      categoryLabel: "클래스",
      state: "open",
      stateLabel: "모집중",
      title: "나만의 엽서 만들기",
      date: "1월 10일 (토)",
      time: "15:00–16:30",
      place: "1층 큰 책상",
      fee: "10,000원 (재료비 포함)",
      seats: "8명",
      desc: "책방에서 고른 문장을 엽서에 직접 써서 친구에게 보내 봐요.",
    });
    console.log(created);
    const get = await getService(created.id);
    console.log(get);
    const patch = await patchService(created.id);
    console.log(patch);
    const dele = await deleteService(created.id, {
      state: "closed",
      stateLabel: "마감",
    });
    console.log(dele);
  } catch (err) {
    console.error(err.message);
  }
}
runService();
