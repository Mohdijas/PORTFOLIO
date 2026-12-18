const projectDetails = {
  phishing: {
    eyebrow: "Project 01 / Python · Threat analysis · Automation",
    title: "Phishing Email Investigation",
    intro: "A Python-based investigation tool designed to examine suspicious email messages, extract indicators of compromise and produce a risk-scored HTML report.",
    sections: [
      ["Objective", "Automate the first-pass analysis of .eml files and make useful evidence easier to review."],
      ["What I used", "Python 3.10+, email, re, hashlib, requests, tldextract, python-dotenv and Jinja2. Development tools included VS Code, Git and a Python virtual environment."],
      ["What I did", "<ul><li>Parsed email headers including From, Reply-To, Return-Path, Subject and Received chain.</li><li>Reviewed SPF, DKIM and DMARC authentication results.</li><li>Extracted URLs, IP addresses and attachment hashes as potential IOCs.</li><li>Checked public IP and indicator reputation using VirusTotal and AbuseIPDB APIs.</li><li>Flagged lookalike domains, urgent language and risky attachments.</li><li>Applied weighted risk scoring and generated a shareable HTML report using Jinja2.</li></ul>"],
      ["Outcome", "The documented test email was classified HIGH risk at 100/100. The underlying rule total was capped at 100. The workflow presents terminal findings and an HTML report, reducing repetitive manual checks."],
      ["What I learned", "Email authentication, spoofing indicators, IOC extraction and enrichment, weighted detection logic, secure API-key handling, and the importance of documenting tool limitations. VirusTotal may return not-found results for unseen indicators and API rate limits must be respected."],
      ["Evidence", "The project includes screenshots and investigation records."],
      ["",`
  <div class="report-card">
    <div class="report-icon">PDF</div>

    <div class="report-info">
      <strong>Investigation report</strong>
      <span>PDF document</span>
    </div>

    <a class="report-action"
       href="assets/projects/Phishing_Email_Analysis.pdf"
       target="_blank"
       rel="noopener noreferrer"
       aria-label="View project report">
       ◉
    </a>

    <a class="report-action"
       href="assets/projects/Phishing_Email_Analysis.pdf"
       download
       aria-label="Download project report">
       ↓
    </a>
  </div>
`]
  ],
},
  wazuh: {
    eyebrow: "Project 02 / Wazuh · SIEM · Threat detection",
    title: "Wazuh SIEM — Security Operations Home Lab",
    intro: "A self-hosted security operations lab built to monitor a Windows endpoint, generate alerts, and practise event investigation using Wazuh.",
    sections: [
      ["Objective", "Build a working SIEM environment and practise endpoint monitoring, detection engineering and alert investigation."],
      ["What I used", "Wazuh 4.14, Ubuntu Server 24.04, Windows 11, UTM, PowerShell, Windows Event Viewer, XML rules and MITRE ATT&CK references."],
      ["What I did", "<ul><li>Deployed the Wazuh Manager, Indexer and Dashboard.</li><li>Integrated a Windows endpoint and verified agent communication.</li><li>Monitored failed logons (4625), account lockouts (4740), PowerShell Script Block Logging (4104) and process creation (4688).</li><li>Created custom brute-force rule 100100 for repeated failed logons within a 120-second window (Level 10).</li><li>Created custom suspicious PowerShell rule 100101 for patterns such as IEX (Level 10).</li><li>Tested file integrity monitoring for file creation, modification and deletion, and reviewed registry startup locations for persistence-related changes.</li><li>Investigated alert details including checksums, timestamps and ownership across ten lab exercises.</li></ul>"],
      ["Outcome", "Successfully deployed the SIEM, connected the Windows endpoint, tested custom detections, and generated file-integrity and registry-related alerts."],
      ["What I learned", "SIEM deployment, Windows event analysis, custom detection rules, endpoint monitoring, file integrity monitoring, alert triage and mapping activity to MITRE ATT&CK."],
      ["Evidence", "The project includes screenshots and investigation records."],
      ["", `
  <div class="report-card">
    <div class="report-icon">PDF</div>

    <div class="report-info">
      <strong>Investigation report</strong>
      <span>PDF document</span>
    </div>

    <a class="report-action"
       href="assets/projects/Wazuh_SOC_Home_Lab_Project.pdf"
       target="_blank"
       rel="noopener noreferrer"
       aria-label="View project report">
       ◉
    </a>

    <a class="report-action"
       href="assets/projects/Wazuh_SOC_Home_Lab_Project.pdf"
       download
       aria-label="Download project report">
       ↓
    </a>
  </div>
`]
  ],
},        

  certification: {
    eyebrow: "Certification / EC-Council",
    title: "Certified SOC Analyst (CSA)",
    intro: "Completed the EC-Council Certified SOC Analyst (CSA) certification.",
    sections: [
      ["Relevant areas", "SOC operations, SIEM and log management, threat detection, indicators of compromise, threat intelligence, incident response, alert triage and investigation."],
      ["Why I completed it", "To build structured knowledge of SOC workflows and strengthen my understanding of security monitoring and incident investigation."]
    ],
    shots: [] /* add screenshot paths, e.g. "images/wazuh-1.png" */
  }
};

// ===== EDIT THESE =====
const LINKS = { email: "", github: "", linkedin: "" }; // e.g. email: "you@gmail.com", github: "https://github.com/yourname"
// Optional real project images (put files in an images/ folder). They replace the drawn visuals automatically.
const PROJECT_IMAGES = { "phishing-visual": "images/phishing-report.png", "wazuh-visual": "images/wazuh-dashboard.png" };
// =======================

function evidenceHTML(item) {
  if (!item.shots || !item.shots.length) return "";
  return '<h3>Evidence</h3><div class="shots">' + item.shots.map(src => `<img src="${src}" alt="${item.title} screenshot" loading="lazy">`).join("") + "</div>";
}

const dialog = document.getElementById("project-dialog");
const dialogBody = document.getElementById("dialog-body");
function showDetails(key) {
  const item = projectDetails[key];
  if (!item) return;
  dialogBody.innerHTML = `<p class="section-kicker">${item.eyebrow}</p><h2>${item.title}</h2><p>${item.intro}</p>${item.sections.map(([heading, body]) => `<h3>${heading}</h3><div>${body}</div>`).join("")}${evidenceHTML(item)}`;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}
document.querySelectorAll(".project-open").forEach(button => button.addEventListener("click", () => showDetails(button.dataset.project)));
document.querySelectorAll(".detail-open").forEach(button => button.addEventListener("click", () => showDetails(button.dataset.detail)));
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));

document.querySelectorAll("[data-link]").forEach(a => {
  const url = LINKS[a.dataset.link];
  if (!url) return;
  const isEmail = a.dataset.link === "email";
  a.href = isEmail ? "mailto:" + url : url;
  if (!isEmail) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  a.removeAttribute("data-placeholder-link");
  const label = a.querySelector("strong");
  if (label) label.textContent = (isEmail ? url : url.replace(/^https?:\/\/(www\.)?/, "")) + " ↗";
});

Object.entries(PROJECT_IMAGES).forEach(([cls, src]) => {
  const box = document.querySelector("." + cls);
  if (!box) return;
  const img = new Image();
  img.alt = box.closest(".project-card").querySelector("h3").textContent + " screenshot";
  img.onload = () => { box.removeAttribute("aria-hidden"); box.innerHTML = ""; box.appendChild(img); };
  img.src = src;
});

const navLinks = [...nav.querySelectorAll("a")];
const observer = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
navLinks.forEach(a => { const s = document.getElementById(a.getAttribute("href").slice(1)); if (s) observer.observe(s); });

document.querySelectorAll("[data-placeholder-link]").forEach(link => link.addEventListener("click", event => {
  event.preventDefault();
  alert("Replace this placeholder with your real profile URL in index.html.");
}));
document.getElementById("year").textContent = new Date().getFullYear();
