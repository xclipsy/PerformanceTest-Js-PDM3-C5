import loginView from "@/views/loginView";
import homeView from "@/views/homeView";
import notFoundView from "@/views/notFound";
import { isAuthenticated } from "@/utils";

const routes = {
  "/": loginView,
  "/home": homeView,
  "/404": notFoundView,
};

export const navigateTo = (path) => {
  history.pushState({}, "", path);
  router();
};

export const router = () => {
  const app = document.querySelector("#app");

  let path = window.location.pathname;

  const authenticated = isAuthenticated();
  if (!authenticated && path !== "/") {
    history.replaceState({}, "", "/");
    path = "/";
  }

  if (authenticated && path === "/") {
    history.replaceState({}, "", "/home");
    path = "/home";
  }

  const view = routes[path] || notFoundView;

  app.innerHTML = view();

  app.querySelectorAll("[data-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const href = link.getAttribute("href");
      navigateTo(href);
    });
  });
};

window.addEventListener("popstate", router);
