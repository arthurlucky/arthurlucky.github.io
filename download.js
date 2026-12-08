(() => {
  const formatBytes = (bytes) => {
    if (!Number.isFinite(bytes) || bytes <= 0) return "";
    const mb = bytes / (1000 * 1000);
    return `${mb.toLocaleString("id-ID", { maximumFractionDigits: 1 })} MB`;
  };

  const formatDate = (value) => {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const setText = (selector, value) => {
    if (!value && value !== 0) return;
    document.querySelectorAll(selector).forEach((el) => {
      el.textContent = String(value);
    });
  };

  const setStatus = (message, state = "ok") => {
    document.querySelectorAll("[data-update-status]").forEach((el) => {
      el.textContent = message;
      el.dataset.state = state;
    });
  };

  const applyVersion = (version) => {
    const build = version.build || version.versionCode;
    setText("[data-version]", version.versionName);
    setText("[data-version-code]", build);
    setText("[data-size]", formatBytes(version.size));
    setText("[data-date]", formatDate(version.publishedAt));
    setText("[data-sha]", version.sha256);
    setText("[data-package]", version.package);
    setText("[data-min-sdk]", version.minSdk ? `Android ${version.minSdk === 24 ? "7.0" : version.minSdk}+ (API ${version.minSdk})` : "");

    const apk = version.apk || "https://github.com/arthurlucky/mirai-releases/releases/latest";
    document.querySelectorAll("[data-download]").forEach((el) => {
      const separator = apk.includes("?") ? "&" : "?";
      el.setAttribute("href", `${apk}${separator}v=${encodeURIComponent(version.versionCode || version.versionName || "latest")}`);
    });

    const notes = document.querySelector("[data-notes]");
    if (notes && Array.isArray(version.notes)) {
      notes.innerHTML = "";
      version.notes.forEach((note) => {
        const item = document.createElement("li");
        item.textContent = note;
        notes.appendChild(item);
      });
    }

    setStatus(`Terbaru: ${version.versionName} · build ${build}`, "ok");

    const checked = document.querySelector("[data-checked]");
    if (checked) {
      checked.textContent = `Dicek ${new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      })}`;
    }
  };

  let checking = false;

  // Sumber utama: GitHub Releases dari repo publik khusus APK.
  // API GitHub mendukung CORS, sedangkan file aset release tidak, jadi metadata
  // diambil lewat API lalu tombol download diarahkan ke aset APK.
  const RELEASE_API =
    "https://api.github.com/repos/arthurlucky/mirai-releases/releases/latest";

  const fetchJson = async (url) => {
    const response = await fetch(`${url}${url.includes("?") ? "&" : "?"}t=${Date.now()}`, {
      cache: "no-store",
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  };

  const versionFromRelease = (release) => {
    const match = /^build-(\d+)$/.exec(release.tag_name || "");
    const build = match ? Number(match[1]) : 0;
    if (!build) throw new Error("Tag rilis tidak dikenali");
    const assets = Array.isArray(release.assets) ? release.assets : [];
    const apk =
      assets.find((a) => a.name === `mirai-${build}.apk`) ||
      assets.find((a) => a.name.endsWith(".apk") && !a.name.includes("armeabi"));
    if (!apk) throw new Error("APK tidak ditemukan di rilis");

    const body = release.body || "";
    const notes = body
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.startsWith("- "))
      .map((line) => line.slice(2).trim())
      .slice(0, 8);
    const shaMatch = /SHA-256:\s*`?([a-f0-9]{64})`?/i.exec(body);

    return {
      versionName: `0.1.${build}`,
      versionCode: build,
      build,
      tag: release.tag_name,
      package: "com.arthurlucky.mirai",
      minSdk: 24,
      size: apk.size,
      sha256: shaMatch ? shaMatch[1] : "",
      publishedAt: release.published_at,
      apk: apk.browser_download_url,
      notes,
    };
  };

  const checkForUpdate = async () => {
    if (checking) return;
    checking = true;
    setStatus("Memeriksa update…", "loading");

    try {
      let version;
      try {
        version = versionFromRelease(await fetchJson(RELEASE_API));
      } catch (remoteError) {
        console.warn("Repo rilis belum bisa diakses, memakai cadangan lokal:", remoteError);
        version = await fetchJson("downloads/version.json");
      }
      applyVersion(version);
    } catch (error) {
      console.error("Gagal memeriksa update:", error);
      setStatus("Gagal memeriksa update. Coba lagi.", "error");
    } finally {
      checking = false;
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    checkForUpdate();
    document.querySelectorAll("[data-check-update]").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.preventDefault();
        checkForUpdate();
      });
    });
  });
})();
