// $(function () {
//  $('.top-header').load('../assets/components/top-header.html')
//  console.log($('.top-header'))
// });
let totalPost = document.querySelector(".totalPost");
let totalCategory = document.querySelector(".totalCategory");
let isPostToday = document.querySelector(".isPosttoday");
async function fetchStatistic() {
  try {
    const res = await fetch(`${API_URL}/statistic-dashboard`, {
      headers: authHeader(),
    });
    const data = await res.json();

    console.log(data);
    console.log(data.total_posts);
    totalPost.innerHTML = data.total_posts;
    totalCategory.innerHTML = data.total_categories;
    if (data.today_published === "no change") {
      isPostToday.innerHTML = data.today_published;
    } else {
      isPostToday.innerHTML = `${data.today_published} today published`;
    }

    totalPost;
  } catch (error) {
    console.error("Error: ", error);
  }
}

fetchStatistic();
