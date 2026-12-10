(function () {
  "use strict";

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("project");
  const project = (CONTENT.projects.items || []).find((item) => item.slug === slug);
  const labels = CONTENT.projects.pageLabels;

  document.getElementById("project-brand").textContent = CONTENT.name;
  document.getElementById("project-all").textContent = labels.allProjects;
  document.getElementById("project-back").textContent = labels.back;

  const setMeta = (selector, attribute, value) => {
    const meta = document.querySelector(selector);
    if (meta) meta.setAttribute(attribute, value);
  };

  if (!project) {
    const title = labels.notFoundTitle + " – " + CONTENT.name;
    document.title = title;
    document.querySelector('meta[name="description"]').setAttribute("content", labels.notFoundText);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", labels.notFoundText);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", labels.notFoundText);
    document.getElementById("project-hero").className = "project-hero";
    document.getElementById("project-title").textContent = labels.notFoundTitle;
    document.getElementById("project-overview").textContent = labels.notFoundText;
    document.getElementById("project-scope-title").remove();
    document.getElementById("project-scope").remove();
    document.getElementById("project-technologies-title").remove();
    document.getElementById("project-technologies").remove();
    document.getElementById("project-overview-title").remove();
    document.getElementById("project-year").remove();
    return;
  }

  const details = project.details;
  const title = project.title + " – " + CONTENT.name;
  const pageUrl = "https://filiphalys.pl/project.html?project=" + encodeURIComponent(project.slug);
  const projectImages = {
    board: "assets/Board-Games-AI.svg",
    "eta-ambulances": "assets/ETA-Ambulances-Map.png",
    map: "assets/DataMining-Python-Package.png"
  };
  const imagePath = projectImages[project.theme] || "assets/logo.png";
  const imageUrl = "https://filiphalys.pl/" + imagePath;

  document.title = title;
  document.querySelector('meta[name="description"]').setAttribute("content", project.description);
  document.querySelector('link[rel="canonical"]').setAttribute("href", pageUrl);
  setMeta('meta[property="og:title"]', "content", title);
  setMeta('meta[property="og:description"]', "content", project.description);
  setMeta('meta[property="og:url"]', "content", pageUrl);
  setMeta('meta[property="og:image"]', "content", imageUrl);
  setMeta('meta[property="og:image:alt"]', "content", project.title);
  setMeta('meta[name="twitter:title"]', "content", title);
  setMeta('meta[name="twitter:description"]', "content", project.description);
  setMeta('meta[name="twitter:image"]', "content", imageUrl);
  document.getElementById("project-hero").className = "project-hero project-hero--" + (project.theme || "default");
  document.getElementById("project-year").textContent = project.year;
  document.getElementById("project-title").textContent = project.title;
  document.getElementById("project-overview-title").textContent = details.overviewTitle;
  document.getElementById("project-overview").textContent = details.overview;
  document.getElementById("project-scope-title").textContent = details.scopeTitle;
  document.getElementById("project-scope").textContent = details.scope;
  document.getElementById("project-technologies-title").textContent = details.technologiesTitle;

  const technologies = document.getElementById("project-technologies");
  (details.technologies || []).forEach((technology) => {
    const item = document.createElement("li");
    item.textContent = technology;
    technologies.appendChild(item);
  });

  const actions = document.getElementById("project-actions");
  if (project.repoUrl) {
    const repository = document.createElement("a");
    repository.className = "project-detail__action";
    repository.href = project.repoUrl;
    repository.target = "_blank";
    repository.rel = "noopener noreferrer";
    repository.textContent = labels.repository;
    actions.appendChild(repository);
  }
  if (project.appUrl) {
    const application = document.createElement("a");
    application.className = "project-detail__action project-detail__action--primary";
    application.href = project.appUrl;
    application.target = "_blank";
    application.rel = "noopener noreferrer";
    application.textContent = labels.application;
    actions.appendChild(application);
  }
})();
