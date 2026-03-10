//

const selectCategoryId = document.getElementById("selectCategoryId");
const postTitle = document.getElementById("title");
const featureImage = document.getElementById("imageUpload");
const contentText = document.getElementById("contentText");
const statusDraft = document.getElementById("statusDraft");
const statusPublish = document.getElementById("statusPublish");
const publishedDate = document.getElementById("publishedDate");
const btnSubmit = document.getElementById("btnSubmit");
let editMode = false;
let id = null;

//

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
async function loadPage() {
  let categories = await fetchCategories();
  let option = "<option selected disabled>Select a category</option>";
  categories.forEach((category) => {
    console.log(category);
    option += `
     <option value='${category.id}' > ${category.name}</option>
     `;
  });
  selectCategoryId.innerHTML = option;
  console.log(categories);
  const params = new URLSearchParams(window.location.search);
  let post_id = params.get("id");
  if (window.location.pathname === `/pages/posts-create.html`) {
    if (post_id) {
      btnSubmit.innerHTML = "Save Edit Post";
      editMode = true;
      id = post_id;
    }
  }
  try {
    const res = await fetch(`${API_URL}/post/${post_id}`, {
      headers: authHeader(),
    });
    const data = await res.json();
    let post = data.data;
    console.log(post);
    postTitle.value = post.title;
    contentText.value = post.content;
    publishedDate.value = post.published_at;
    if (post.status == "draft") {
      statusDraft.checked = true;
    } else if (post.status == "published") {
      statusPublish.checked = true;
    }

    let option = "<option selected disabled>Select a category</option>";
    categories.forEach((category) => {
      console.log(category);
      option += `
     <option value='${category.id}' ${post.category.name == category.name ? "selected" : ""}> ${category.name}</option>
     `;
    });
    selectCategoryId.innerHTML = option;
  } catch (error) {
    console.error("Error: ", error);
  }
}

const formSubmitPost = document.getElementById("formSubmitPost");
async function handleSubmitPost(e) {
  e.preventDefault();
  let formData = new FormData();
  console.log(postTitle.value);
  user = JSON.parse(localStorage.getItem("user"));
  formData.append("title", postTitle.value);
  formData.append("content", contentText.value);
  formData.append("category_id", selectCategoryId.value);
  formData.append("user_id", user.id);
  formData.append(
    "status",
    statusDraft.checked ? statusDraft.value : statusPublish.value,
  );
  formData.append("published_at", publishedDate.value);
  if (featureImage.files.length > 0) {
    formData.append("featured_image", featureImage.files[0]);
  }
  try {
    editMode ? (url = `${API_URL}/post/${id}`) : (url = `${API_URL}/post`);
    editMode ? formData.append("_method", "PATCH") : null;
    const res = await fetch(url, {
      headers: authHeader(),
      body: formData,
      method: "POST",
    });
    const data = await res.json();

    Swal.fire({
      title: "Success!",
      text: editMode
        ? "Post Update Successfully."
        : "Post Create Successfully.",
      icon: "success",
      confirmButtonText: "ok",
    }).then((e) => {
      if (e.isConfirmed) {
        editMode ? (window.location.href = "posts-list.html") : "";
        
      }
    });

    e.target.reset();

    console.log(data);
  } catch (error) {
    console.error("Error: ", error);
  }
}

formSubmitPost.addEventListener("submit", handleSubmitPost);
loadPage();
