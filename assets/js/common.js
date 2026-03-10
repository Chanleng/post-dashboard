const API_URL = "http://127.0.0.1:8000/api";
const token = document.cookie
  .split("; ")
  .find((row) => row.startsWith("auth_token="))
  ?.split("=")[1];
console.log(token);
if (!token) {
  window.location.href = "index.html";
}

function authHeader() {
  return {
    Accept: "application/json",
    Authorization: "Bearer " + token,
  };
}

$(function () {
  $(".sidebar").load("../assets/components/sidebar.html", function () {
    if (window.location.pathname.includes("categories")) {
      $(".categories-action").addClass("bg-gray-800");
    }
    if (window.location.pathname.includes("dashboard")) {
      $(".dashboard-action").addClass("bg-gray-800");
    }
    if (window.location.pathname.includes("posts-create")) {
      $(".posts-create-action").addClass("bg-gray-800");
    }
    if (window.location.pathname.includes("posts-list")) {
      $(".post-action").addClass("bg-gray-800");
    }
  });
});

$(function () {
  $(".top-header").load("../assets/components/top-header.html", function () {
    let user = JSON.parse(localStorage.getItem("user"));
    $(".user-name").html(`${user.name}`);
    $(".user-profile").attr(
      "src",
      `https://ui-avatars.com/api/?name=${user.name}&background=3b82f6&color=fff`,
    );
    if (window.location.pathname.includes("posts-list")) {
      $(".search").html(`
        <input
              id='searchPost'
                type="text"
                placeholder="Search posts..."
                class="w-64 px-4 py-2 pl-10 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
         <i class="fas fa-search absolute left-3 top-3 text-gray-400"></i>`);

      $(".header-title").html("Blog Posts");

      let timer;
      document.getElementById("searchPost").addEventListener("input", (e) => {
        clearTimeout(timer);
        const keyword = e.target.value.trim();
        timer = setTimeout(() => {
          window.dispatchEvent(
            new CustomEvent("post-search", {
              detail: { keyword },
            }),
          );
        }, 300);
        // waits 300ms after typing
      });
    } else if (window.location.pathname.includes("dashboard")) {
      {
        $(".header-title").html("Dashboard");
      }
    } else if (window.location.pathname.includes("posts-create")) {
      $(".header-title").html("Create New Post");
    }
    $("#btn-logout").click(async () => {
      const res = await fetch(`${API_URL}/logout`, {
        method: "POST",
        headers: authHeader(),
      });
      const data = await res.json();
      console.log(data);
      if (data.success) {
        document.cookie = "auth_token=; max-age=0; path=/;";
        localStorage.removeItem("user");
        window.location.href = "index.html";
      }
    });
  });
});
