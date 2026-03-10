let btnNext = document.getElementById("btnNext");
let btnPrev = document.getElementById("btnPrev");
let formFilter = document.getElementById("formFilter");
let btnApplySearch = document.getElementById("btnApplySearch");
let selectCategory = document.getElementById("selectCategory");
let selectStatus = document.getElementById("selectStatus");
let currentStatus = "";
let currentCategory = "";
let currentKeyword = "";
async function fetchCategories() {
  try {
    const res = await fetch(`${API_URL}/category`, {
      headers: authHeader(),
    });
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error("Error: ", error);
  }
}

async function init() {
  const categories = await fetchCategories();
  randerCategories(categories);
  loadPage(1);
}

init();

async function fetchPosts(page, status = "", category = "") {
  let params = new URLSearchParams();
  params.append("page", page);
  if (status) params.append("status", status);
  if (category) params.append("category", category);
  if (currentKeyword) params.append("search", currentKeyword);

  try {
    let url = `${API_URL}/post?${params.toString()}`;
    const res = await fetch(url, {
      headers: authHeader(),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error : ", error);
  }
}

function randerPost(posts) {
  let card = "";
  posts.forEach((post) => {
    card += `
                 <div
                class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <img
                  src="${post.featured_image}"
                  alt="Post"
                  class="w-full h-48 object-cover"
                />
                <div class="p-5">
                  <div class="flex items-center justify-between mb-2">
                    <span
                      class="px-3 py-1 text-xs font-semibold text-blue-700 bg-blue-100 rounded-full"
                      >${post.category.name}</span
                    >
                    <span
                      class="px-3 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full"
                      >${post.status}</span
                    >
                  </div>
                  <h3
                    class="text-lg font-semibold text-gray-800 mb-2 line-clamp-2"
                  >
                    ${post.title}
                  </h3>
                  <p class="text-sm text-gray-600 mb-4 line-clamp-2">
                   ${post.content}
                  </p>
                  <div
                    class="flex items-center justify-between text-sm text-gray-500 mb-4"
                  >
                    <span
                      ><i class="far fa-calendar mr-1"></i> ${post.published_at}</span
                    >
                    <span><i class="far fa-eye mr-1"></i> 1.2k views</span>
                  </div>
                  <div class="flex items-center justify-between pt-4 border-t">
                    <a
                      href="#"
                      class="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      <i class="fas fa-eye mr-1"></i> View
                    </a>
                    <a
                      href="posts-create.html?id=${post.id}"
                      class="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                    >
                      <i class="fas fa-edit mr-1"></i> Edit
                    </a>
                    <button
                     type='button'
                      class="text-red-600 hover:text-red-800 text-sm font-medium btnDelete"
                      data-id='${post.id}'
                    >
                      <i class="fas fa-trash mr-1"></i> Delete
                    </button>
                  </div>
                </div>
              </div>
  
  `;
  });

  document.getElementById("category-card").innerHTML = card;
}

document.getElementById("category-card").addEventListener("click", (e) => {
  if (e.target.classList.contains("btnDelete")) {
    console.log(e.target.dataset.id);
    let id = e.target.dataset.id;
    Swal.fire({
      title: "Delete Post?",
      text: "This post will be delete!",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it",
    }).then(async (e) => {
      console.log(e);
      if (e.isConfirmed) {
        try {
          const res = await fetch(`${API_URL}/post/${id}`, {
            headers: authHeader(),
            method: "DELETE",
          });

          Swal.fire({
            title: "Success",
            text: "Post Delete succefully",
            icon: "success",
            confirmButtonText: "ok",
          }).then((e) => {
            if (e.isConfirmed) {
              window.location.reload();
            }
          });
        } catch (error) {
          console.error("Error: ", error);
        }
      }
    });
  }
  console.log(e.target);
});

function randerCategories(categories) {
  let option = "<option value='' selected>Select a category</option>";
  categories.forEach((category) => {
    option += `
     <option value='${category.name}' > ${category.name}</option>
     `;
  });
  selectCategory.innerHTML = option;
}

let currentPage = 1;
async function loadPage(page = 1) {
  const posts = await fetchPosts(
    page,
    currentStatus,
    currentCategory,
    currentKeyword,
  );
  randerPost(posts.data);
  let totalPage = posts.meta.last_page;
  currentPage = posts.meta.current_page;
  !posts.links.prev ? (btnPrev.disabled = true) : (btnPrev.disabled = false);
  !posts.links.next ? (btnNext.disabled = true) : (btnNext.disabled = false);

  console.log(posts);

  let btnNumPage = "";

  for (let page = 1; page <= totalPage; page++) {
    btnNumPage += `
    <button
      data-page="${page}"
      class="px-4 py-2 ${posts.meta.current_page == page ? "bg-blue-600 text-white" : ""} border border-blue-600 rounded-lg "
    >
      ${page}
    </button>
  `;
  }

  document.getElementById("btnNumPage").innerHTML = btnNumPage;
}

btnNext.addEventListener("click", () => loadPage(currentPage + 1));
btnPrev.addEventListener("click", () => loadPage(currentPage - 1));
btnNumPage.addEventListener("click", (e) => {
  if (!e.target.dataset.page) return;
  loadPage(e.target.dataset.page);
});
loadPage();
btnApplySearch.addEventListener("click", async () => {
  currentStatus = selectStatus.value || "";
  currentCategory = selectCategory.value || "";
  console.log(currentCategory);
  console.log(currentStatus);
  loadPage(1);
});

window.addEventListener("post-search", (e) => {
  currentKeyword = e.detail.keyword;
  console.log(currentKeyword);
  loadPage(1); // reset pagination
});
