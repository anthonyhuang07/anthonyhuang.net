const inApp = document.querySelector("#inApp")
const menu = document.querySelector(".menu")
const aboutme = document.querySelector(".aboutme")
const projects = document.querySelector(".projects")
const contacts = document.querySelector(".contacts")
const music = document.querySelector(".music")
const appView = document.querySelector(".appView")

window.onkeydown = (e) => {
    if(e.keyCode == 27){
        if (appView.style.visibility === "visible") {
            hideAppView();
        } else {
            returnHome();
        }
    }
}

function appOpen(app) {
  document.querySelectorAll('.menu').forEach(menu => {
    menu.style.visibility = 'hidden';
    menu.style.opacity = '0';
  });
  document.querySelector('#inApp').style.visibility = 'visible';
  document.querySelector('#inApp').style.opacity = '1';

  if (app === 1) {
    document.querySelector('.menu.aboutme').style.visibility = 'visible';
    document.querySelector('.menu.aboutme').style.opacity = '1';

    createApp();
  } else if (app === 2) {
    document.querySelector('.menu.projects').style.visibility = 'visible';
    document.querySelector('.menu.projects').style.opacity = '1';

    createProject();
    attachProjectListeners();
  } else if (app === 3) {
    document.querySelector('.menu.contacts').style.visibility = 'visible';
    document.querySelector('.menu.contacts').style.opacity = '1';
  } else if (app === 4) {
    document.querySelector('.menu.music').style.visibility = 'visible';
    document.querySelector('.menu.music').style.opacity = '1';
  }
}

function returnHome(){
    inApp.style.visibility = aboutme.style.visibility = appView.style.visibility = projects.style.visibility = contacts.style.visibility = music.style.visibility = "hidden";
    inApp.style.opacity = menu.style.opacity = appView.style.opacity = "0";
    document.activeElement.blur();
}

function hideAppView(){
    appView.style.visibility = "hidden"
    appView.style.opacity = "0"
    appView.style.overflow = "hidden"
}

function cycleName(){
  const nameEl = document.querySelector("#name");
  const names = ["Anthony Huang", "黄嘉言", "アンソニー"];
  let index = 0;
  const fadeDuration = 500;
  setInterval(() => {
    nameEl.style.opacity = "0"; // fade out
    // fallback after fade completes regardless of tab visibility
    setTimeout(() => {
      index = (index + 1) % names.length;
      nameEl.textContent = names[index];
      nameEl.style.opacity = "1"; // fade in
    }, fadeDuration);
  }, 3000);
}

async function setRandomBackground() { // replace old manual background selection – written by codex
  const bgDiv = document.getElementById("bg");
  if (!bgDiv) return;

  const folder = new URL("/assets/backgrounds/", location.origin);
  let image = new URL("HongKong.jpg", folder);
  try {
    const response = await fetch(folder, { cache: "no-store" });
    if (!response.ok) throw new Error(`Background listing returned ${response.status}`);
    const listing = new DOMParser().parseFromString(await response.text(), "text/html");
    const images = Array.from(listing.querySelectorAll("a[href]"), link =>
      new URL(link.getAttribute("href"), folder)
    ).filter(url => url.origin === folder.origin && url.pathname.startsWith(folder.pathname) &&
      /^[^/]+\.(avif|gif|jpe?g|png|svg|webp)$/i.test(url.pathname.slice(folder.pathname.length)));
    if (images.length) image = images[Math.floor(Math.random() * images.length)];
  } catch (error) {
    console.warn("Could not read the backgrounds folder", error);
  }
  const wallpaper = new Image();
  wallpaper.src = image.href;
  try {
    await wallpaper.decode();
    bgDiv.style.backgroundImage = `url("${image.href}")`;
  } catch (error) {
    console.warn("Could not load wallpaper", image.href, error);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setRandomBackground();
  cycleName();
});
