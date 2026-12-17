(() => {
  const config = window.NEXO_CONFIG || {};
  const owner = config.githubOwner || "Nextrich";
  const repo = config.githubRepo || "NEXO";
  const configured = owner !== "YOUR_GITHUB_USERNAME" && repo;
  const repoUrl = configured ? `https://github.com/${owner}/${repo}` : "https://github.com/";
  const releasesUrl = configured ? `${repoUrl}/releases` : "https://github.com/";
  const githubLink = document.getElementById("github-link");
  const aboutGithub = document.getElementById("about-github");
  const releasesLink = document.getElementById("releases-link");
  const downloadButton = document.getElementById("download-button");
  const versionLabel = document.getElementById("version-label");
  const downloadNote = document.getElementById("download-note");
  [githubLink, aboutGithub].forEach(a => a.href = repoUrl);
  releasesLink.href = releasesUrl;
  downloadButton.href = releasesUrl;
  document.getElementById("year").textContent = new Date().getFullYear();

  if (!configured) {
    downloadButton.addEventListener("click", event => {
      event.preventDefault();
      downloadNote.textContent = "Сначала укажи GitHub username в файле config.js";
      downloadNote.classList.add("status-error");
    });
  } else {
    fetch(`https://api.github.com/repos/${owner}/${repo}/releases/latest`, {
      headers: { "Accept": "application/vnd.github+json" }
    })
    .then(response => {
      if (!response.ok) throw new Error("Release not found");
      return response.json();
    })
    .then(release => {
      const version = (release.tag_name || config.fallbackVersion || "").replace(/^v/i, "");
      if (version) versionLabel.textContent = `Последняя версия: ${version}`;
      const asset = (release.assets || []).find(item => /\.exe$/i.test(item.name))
        || (release.assets || []).find(item => /\.zip$/i.test(item.name));
      if (asset) {
        downloadButton.href = asset.browser_download_url;
        downloadNote.textContent = `${asset.name} · GitHub Releases`;
      } else {
        downloadButton.href = release.html_url || releasesUrl;
        downloadNote.textContent = "Открой релиз и выбери файл для скачивания";
      }
    })
    .catch(() => {
      versionLabel.textContent = `Текущая версия: ${config.fallbackVersion || "—"}`;
      downloadNote.textContent = "Последние сборки и исходники — на GitHub Releases";
    });
  }

  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));
})();