console.log(API_URL);

// variable declare

let categoryName = document.getElementById("categoryName");
let categoryDescription = document.getElementById("categoryDescription");
let btnSubmitCategory = document.getElementById("btnSubmitCategory");
let formSubmitCategory = document.getElementById("formSubmitCategory");
let addCategory = document.getElementById("addCategory");
let editMode = false;
let categoryId = null;

//

async function fetchCategories() {
  try {
    const res = await fetch(`${API_URL}/category`, {
      headers: authHeader(),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error : ", error);
  }
}

function randerCategory(categories) {
  let row = "";
  categories.forEach((category) => {
    row += `

   <tr class="hover:bg-gray-50">
                    <td class="px-6 py-4">
                      <div class="flex items-center">
                        <span
                          class="w-3 h-3 bg-blue-500 rounded-full mr-3"
                        ></span
                        ><span class="text-sm font-medium text-gray-900"
                          >${category.name}</span
                        >
                      </div>
                    </td>
                    <td class="px-6 py-4">
                      <div class="text-sm text-gray-500">${category.description}</div>
                    </td>
                    <td class="px-6 py-4">
                      <span
                        class="px-3 py-1 text-xs font-semibold text-blue-700 bg-blue-100 rounded-full"
                        >${category.post_count} posts</span
                      >
                    </td>
                    <td
                      class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium"
                    >
                      <button
                      @click="showModal = true"
                        class="text-indigo-600 hover:text-indigo-900 mr-3"
                        ><i class="fas fa-edit editCategory" data-id='${category.id}'></i
                      ></button>
                      <button  class="text-red-600 hover:text-red-900"
                        ><i class="fas fa-trash"></i
                      ></button>
                    </td>
      </tr>
  
  `;
  });
  document.getElementById("category-list").innerHTML = row;
}

async function handleEditCategory(id) {
  try {
    const res = await fetch(`${API_URL}/category/${id}`, {
      headers: authHeader(),
    });
    const data = await res.json();
    console.log(data);
    let category = data.data;
    categoryName.value = category.name;
    categoryDescription.value = category.description;
  } catch (error) {
    console.error("Error :", error);
  }
}

let tableCategory = document.getElementById("tableCategory");
tableCategory.addEventListener("click", (e) => {
  console.log(e.target.classList.contains("editCategory"));
  if (e.target.classList.contains("editCategory")) {
    categoryId = e.target.dataset.id;
    handleEditCategory(e.target.dataset.id);
    editMode = true;
  }
});

async function handleSubmitCategory(e) {
  e.preventDefault();
  console.log(e.target);
  let formData = new FormData(e.target);
  try {
    let url = editMode
      ? `${API_URL}/category/${categoryId}`
      : `${API_URL}/category`;

    if (editMode) {
      formData.append("_method", "PUT");
    }
    const res = await fetch(url, {
      method: "POST",
      headers: authHeader(),
      body: formData,
    });
    const data = await res.json();
    editMode = false;
    loadPage();
    console.log(data);
  } catch (error) {
    console.error("Error : ", error);
  }
}

formSubmitCategory.addEventListener("submit", handleSubmitCategory);

async function loadPage() {
  let categories = await fetchCategories();
  console.log(categories.data);
  randerCategory(categories.data);
}
loadPage();
