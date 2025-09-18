const signupBtn = document.querySelector(".signup");
const signinBtn = document.querySelector(".signin");
const logoutBtn = document.querySelector(".logout");
const signupForm = document.querySelector("#signupForm");
const signinForm = document.querySelector("#signinForm");
const content = document.querySelector("#content");
const welcome = document.querySelector("#welcome");

    window.onload = () => {
      const currentUser = localStorage.getItem("currentUser");
      if (currentUser) {
        showUser(currentUser);
        music(); // load songs when logged in
      }
    };

    signupBtn.addEventListener("click", () => {
      signupForm.classList.remove("d-none");
      signinForm.classList.add("d-none");
    });
    //  signupForm.addEventListener("keyup", (e) => {
    //       if (e.key === "Enter") {
    //         document.getElementById('eSignUp').click();
    //       }
    //     });

    signinBtn.addEventListener("click", () => {
      signinForm.classList.remove("d-none");
      signupForm.classList.add("d-none");
    });

// .queryselector works just like .getelementbyid just that its more flexible works with class .class and #id
    document.getElementById("signupSubmit").addEventListener("click", () => {
      const username = document.querySelector("#signupUsername").value.trim();
      const password = document.querySelector("#signupPassword").value.trim();

      if (!username || !password) return alert("All fields required!");

      let users = JSON.parse(localStorage.getItem("users")) || [];
      if (users.find(u => u.username === username)) {
        alert("User already exists!");
        return;
      }

      users.push({ username, password });
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("currentUser", username);
      showUser(username);
      music();
    });


    document.getElementById("signinSubmit").addEventListener("click", () => {
      const username = document.querySelector("#signinUsername").value.trim();
      const password = document.querySelector("#signinPassword").value.trim();

      let users = JSON.parse(localStorage.getItem("users")) || [];
      const user = users.find(u => u.username === username && u.password === password);

      if (!user) {
        alert("Invalid username or password!");
        return;
      }

      localStorage.setItem("currentUser", username);
      showUser(username);
      music();
    });

    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("currentUser");
      welcome.classList.add("d-none");
      content.classList.add("d-none");
      signinBtn.classList.remove("d-none");
      signupBtn.classList.remove("d-none");
      logoutBtn.classList.add("d-none");
      document.getElementById("show").innerHTML = "";
    });

 // .remove to show .add to remove


    function showUser(username) {
      welcome.textContent = `Welcome, ${username}!`;
      welcome.classList.remove("d-none");
      content.classList.remove("d-none");
      signupForm.classList.add("d-none");
      signinForm.classList.add("d-none");
      signinBtn.classList.add("d-none");
      signupBtn.classList.add("d-none");
      logoutBtn.classList.remove("d-none");
    }

    // ===== My Music =====
    let Biliski = "https://musicapi-19wk.onrender.com/music/myAPI";
    let allSongs = [];

    const renderSongs = (songs) => {
      const show = document.getElementById("show");
      show.innerHTML = "";
      if (!songs.length) {
        show.innerHTML = `<div class="text-center text-muted">No songs found.</div>`;
        return;
      }
      songs.forEach((song) => {
        show.innerHTML += `
          <div class="col-12 col-sm-6 col-md-4 col-lg-3">
            <div class="card h-100 shadow-sm bg-secondary text-light border-0">
              <img src="${song.songImage}" class="card-img-top" alt="Song Image" style="height: 200px; object-fit: cover;">
              <div class="card-body d-flex flex-column">
                <h5 class="card-title mb-1">${song.songTitle}</h5>
                <p class="card-text mb-1"><span class="fw-semibold">Artist:</span> ${song.artistName}</p>
                <p class="card-text mb-1"><span class="fw-semibold">Album:</span> ${song.albumName}</p>
                <p class="card-text mb-2"><span class="fw-semibold">Release:</span> ${song.releaseDate}</p>
                <audio controls src="${song.songUrl}" class="w-100 mt-auto"></audio>
              </div>
            </div>
          </div>
        `;
      });
    };

    const music = () => {
      const show = document.getElementById("show");
      show.innerHTML =
        '<div class="text-center w-100 py-5"><div class="spinner-border text-primary" role="status"></div></div>';
      fetch(Biliski)
        .then((response) => response.json())
        .then((data) => {
          allSongs = data;
          renderSongs(allSongs);
        })
        .catch((err) => {
          show.innerHTML = `<div class="alert alert-danger text-center">Failed to load music. Please try again later.</div>`;
        });
    };

    document.addEventListener("DOMContentLoaded", () => {
      const searchInput = document.getElementById("searchInput");
      const searchBtn = document.getElementById("searchBtn");
      if (searchBtn && searchInput) {
        searchBtn.addEventListener("click", () => {
          const query = searchInput.value.trim().toLowerCase();
          if (!query) {
            renderSongs(allSongs);
            return;
          }
          const filtered = allSongs.filter(
            (song) =>
              song.songTitle.toLowerCase().includes(query) ||
              song.artistName.toLowerCase().includes(query) ||
              song.albumName.toLowerCase().includes(query)
          );
          renderSongs(filtered);
        });
        searchInput.addEventListener("keyup", (e) => {
          if (e.key === "Enter") {
            searchBtn.click();
          }
        });
      }
    });