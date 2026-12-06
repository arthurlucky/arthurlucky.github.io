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
    setText("[data-version]", version.versionName);
    setText("[data-version-code]", version.versionCode);
    setText("[data-size]", formatBytes(version.size));
    setText("[data-date]", formatDate(version.publishedAt));
    setText("[data-sha]", version.sha256);
    setText("[data-package]", version.package);
    setText("[data-min-sdk]", version.minSdk ? `Android ${version.minSdk === 24 ? "7.0" : version.minSdk}+ (API ${version.minSdk})` : "");

    const apk = version.apk || "https://github.com/arthurlucky/arthurlucky.github.io/releases/latest/download/mirai.apk";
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

    setStatus(`Terbaru: ${version.versionName} · build ${version.versionCode}`, "ok");

    const checked = document.querySelector("[data-checked]");
    if (checked) {
      checked.textContent = `Dicek ${new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      })}`;
    }
  };

  let checking = false;

  const checkForUpdate = async () => {
    if (checking) return;
    checking = true;
    setStatus("Memeriksa update…", "loading");

    try {
      const response = await fetch(`downloads/version.json?t=${Date.now()}`, {
        cache: "no-store",
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      applyVersion(await response.json());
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
