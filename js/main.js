import { BASE_URL } from "./api.js";
import {
  getServiceList,
  getService,
  createService,
  patchService,
  deleteService,
} from "./service/events.js";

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

/* 에러 처리 */

async function runService() {
  const eventsSection = document.querySelector("#events");

  try {
    // 화면
    eventsSection.classList.add("is-loading");

    // 목록
    const list = await getServiceList();
    console.log(list);
    // 화면
    if (list.length === 0) {
      eventsSection.classList.add("is-empty");
      return;
    }
    eventsSection.classList.remove("is-error", "is-empty");

    // // 생성
    // const created = await createService({
    //   id: "class-3",
    //   category: "class",
    //   categoryLabel: "클래스",
    //   state: "open",
    //   stateLabel: "모집중",
    //   title: "나만의 엽서 만들기",
    //   date: "1월 10일 (토)",
    //   time: "15:00–16:30",
    //   place: "1층 큰 책상",
    //   fee: "10,000원 (재료비 포함)",
    //   seats: "8명",
    //   desc: "책방에서 고른 문장을 엽서에 직접 써서 친구에게 보내 봐요.",
    // });
    // console.log(created);
    // // 가져오기
    // const get = await getService(created.id);
    // console.log(get);
    // // 수정
    // const patch = await patchService(created.id, {
    //   state: "closed",
    //   stateLabel: "마감",
    // });
    // console.log(patch);
    // // 삭제
    // const dele = await deleteService(created.id);
    // console.log(dele);
  } catch (err) {
    console.error(err.message);
    eventsSection.classList.add("is-error");
  } finally {
    eventsSection.classList.remove("is-loading");
  }
}
runService();
document.querySelector(".status-retry").addEventListener("click", runService);
