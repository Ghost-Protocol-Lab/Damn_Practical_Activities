(() => {
  "use strict";
  const TASKS = {
  human: [
    { id:'01', title:'OSINT on a Friend', desc:'Conduct a structured OSINT investigation on a consenting friend. Map their full digital footprint across platforms, usernames, employer info, and metadata. Produce a written report.' },
    { id:'02', title:'GeoOSINT on an Image', desc:'Given a photo stripped of metadata, identify its exact or approximate location using only visual clues: signage, architecture, vegetation, shadows, road markings.' },
    { id:'03', title:'Trace Labs Weekly Challenges', desc:'Complete the current week\'s missing-persons-style OSINT challenges on Trace Labs. Document your methodology in enough detail that someone else could replicate your findings.' },
    { id:'04', title:'Phishing Email on a Friend', desc:'With explicit written consent, craft and send a realistic but harmless phishing email to a friend. Track whether it\'s clicked or reported. Debrief them thoroughly afterward.' },
    { id:'05', title:'Deep OSINT on Self or Friend', desc:'Go beyond surface OSINT: chase data brokers, old forum accounts, breach data, archived pages, and years of username history. Produce a full sensitivity-categorized report.' },
    { id:'07', title:'Fake Social Account Observation', desc:'Build a believable sock-puppet persona on a social platform and document who it attracts and how. Log every interaction. Never impersonate a real person.' },
    { id:'08', title:'Clone a Famous Site Locally', desc:'Recreate the front-end and core functionality of a well-known website running only on localhost. Focus on functionality over aesthetics. Never deploy publicly.' },
    { id:'09', title:'GeoGuessr 3-Win Streak', desc:'Play GeoGuessr in multiplayer/duel mode and win three rounds consecutively against a live opponent using visual clues only. Screenshot your streak as proof.' },
    { id:'10', title:'Build a Burner OSINT Persona', desc:'Construct a fully consistent fictional identity across at least two platforms. Keep a "persona bible." Audit it yourself after one week for inconsistencies.' },
    { id:'11', title:'Bypass Your Own Phishing Filter', desc:'Set up an open-source email security layer then craft messages designed to slip past it. Vary one evasion technique at a time and log what gets caught vs. missed.' },
    { id:'12', title:'Flood an OSINT Tactic with Noise', desc:'Pick one OSINT technique used against you (username search, reverse image) and deliberately flood it with plausible decoy data about yourself. Measure the degraded accuracy.' },
    { id:'13', title:'Search for Your Own Dark Web Data', desc:'Use Have I Been Pwned, your password manager\'s breach monitor, and Tor Browser (passively) to check if your personal data has surfaced in any known leaks.' },
    { id:'14', title:'Deepfake Detection Test', desc:'Score yourself against a labeled set of 10+ AI-generated vs. real audio/video samples. After each, identify the specific cue that gave it away or fooled you.' },
    { id:'15', title:'Reduce Your Digital Footprint', desc:'Spend a day closing unused accounts (JustDeleteMe), opting out of data brokers, and tightening privacy settings. Document every removal and compare before/after.' },
    { id:'16', title:'Build Rapport with a New Circle', desc:'Meet a new group of people and practice active listening, mirroring, and open-ended questioning. Reflect on what built genuine trust versus what felt forced.' },
  ],
  high: [
    { id:'31', title:'Find a Vuln in an Open Source App', desc:'Audit a real open source application manually for logic bugs, injection points, or broken auth. If you find something real, submit a responsible disclosure.' },
    { id:'32', title:'Recreate a Recent CVE from Scratch', desc:'Pick a CVE from the last 12 months, set up the vulnerable environment, and reproduce it yourself from the advisory alone. Explain the root cause and the patch.' },
    { id:'33', title:'Bug Bounty: Find One Vulnerability', desc:'Register on HackerOne or Bugcrowd, pick a beginner-friendly scope, and find and submit at least one valid vulnerability. Quality of write-up matters as much as severity.' },
    { id:'34', title:'Honeypot Vulnerable Website', desc:'Deploy DVWA or Juice Shop on a VPS with full logging. Run it for a week and report what hit it: scan types, IP origins, payloads attempted, attacker objectives.' },
    { id:'35', title:'Write a Burp/ZAP Extension', desc:'Automate a recon step you do manually by writing a custom Burp or ZAP extension. Test it on DVWA or Juice Shop before pointing it at anything real.' },
    { id:'36', title:'AD Lab: BadBlood + GOAD', desc:'Build a Windows AD lab with BadBlood and GOAD. Attack it with BloodHound, Kerberoasting, and ACL abuse. Achieve Domain Admin via at least two distinct paths.' },
    { id:'37', title:'Document Beacon + Hit Tracking', desc:'Embed a Canarytoken or tracking beacon in a document you control and share it with a consenting person. Log all metadata that comes back on callback.' },
    { id:'38', title:'Establish Persistence on Own Machine', desc:'After gaining access to a machine you own, plant a persistent foothold that survives a reboot. Then detect and fully remove it using Autoruns or equivalent.' },
    { id:'39', title:'EDR Bypass with Obfuscation', desc:'Install Wazuh or LimaCharlie on a lab VM, then attempt to evade it using obfuscation techniques. Change one variable at a time. Log what fires and what misses.' },
    { id:'40', title:'DLP Bypass through Obfuscation', desc:'Set up OpenDLP or similar, then exfiltrate dummy sensitive data using encoding, steganography, and DNS tunneling. Document every channel: caught vs. missed.' },
    { id:'41', title:'Firewall Bypass via Stealth', desc:'Set up pfSense or iptables with strict outbound rules then tunnel traffic out using ICMP, DNS, or HTTPS channels. Log which rule change would have stopped it.' },
    { id:'42', title:'SIEM Evasion: Full Attack Chain', desc:'Build a SIEM with Wazuh or ELK, write Sigma rules, then execute a full attack chain trying to stay undetected at every stage. Map what was caught vs. missed.' },
    { id:'43', title:'WAF Bypass', desc:'Deploy ModSecurity + OWASP CRS in front of DVWA. Attempt to land SQLi, XSS, and command injection past it using encoding and logic bypass techniques.' },
    { id:'44', title:'External Network Mapping', desc:'Map your org\'s or university\'s externally visible attack surface using Shodan, Amass, crt.sh, and DNSdumpster. Get written permission. Produce an attack surface report.' },
    { id:'45', title:'Internal Network Mapping', desc:'From inside the network with permission, discover all hosts, services, and OS fingerprints using Nmap. Map what a regular user account can reach vs. an admin.' },
    { id:'46', title:'Build a Custom C2 Framework', desc:'Write a minimal C2 agent and server from scratch in Python or Go. Test whether your own EDR detects it. Iterate on evasion. Keep everything air-gapped.' },
    { id:'47', title:'Domain Fronting / Traffic Shaping', desc:'Disguise exfil traffic as legitimate cloud traffic or slow-exfil it to blend with baseline. Check whether your SIEM or DLP notices. Build the detection rule afterward.' },
    { id:'48', title:'LOLBins vs. EDR', desc:'Work through the LOLBAS list in a Windows VM with an EDR running. Run at least 10 techniques via Atomic Red Team. Map every detection gap by technique ID.' },
    { id:'49', title:'Authorized Physical Penetration', desc:'With written authorization, attempt physical access to a building: tailgating, social engineering, badge bypass. Carry your letter. Report every control that failed.' },
    { id:'50', title:'Threat Actor Research + Reproduce TTPs', desc:'Pick an APT group, read all public reporting, map every technique to ATT&CK, and simulate at least 5 of their TTPs in an isolated lab using Atomic Red Team.' },
  ],
  low: [
    { id:'51', title:'Reverse Engineer a Linux Utility', desc:'Pick a compiled Linux binary and reverse-engineer it with Ghidra or Radare2. Name at least five functions correctly and cross-validate against the actual source code.' },
    { id:'52', title:'Reverse Engineer an App Legally', desc:'Pick a closed-source app you own a license for and reverse one specific question about it: how does the license check work? What is this file format? Document your methodology.' },
    { id:'53', title:'Wireshark: Full Traffic Inspection', desc:'Capture 30+ minutes of real traffic on your network. Identify every distinct external host your devices contact. Flag anything unencrypted or unexpected.' },
    { id:'54', title:'MalwareBazaar Sample Analysis', desc:'Download a documented sample, do static analysis first, then run it in an isolated sandbox. Produce a report: hash, file type, IOCs, persistence mechanism, behavior summary.' },
    { id:'55', title:'Firmware Forensics', desc:'Download public firmware for a consumer device. Extract with Binwalk, scan with Firmwalker. Find hardcoded credentials, private keys, or insecure services.' },
    { id:'56', title:'Memory Dump Analysis', desc:'Capture a full RAM dump of your machine. Analyze with Volatility 3: extract process list, network connections, and a test artifact you planted deliberately before dumping.' },
    { id:'57', title:'Full Disk Image Analysis', desc:'Create a forensic image of a drive and mount it read-only in Autopsy. Produce a timeline, recover one deleted file, and identify three artifact categories.' },
    { id:'58', title:'Registry Forensics', desc:'Analyze Windows registry hives with Registry Explorer. Find every USB device ever connected, all run-key persistence entries, and the 10 most recently executed apps.' },
    { id:'59', title:'Event Log Forensics', desc:'Analyze your system logs with Chainsaw + Sigma rules. Identify your own logon history, find one unexpected event, and map it to a MITRE ATT&CK technique ID.' },
    { id:'60', title:'Build a Rootkit Detector', desc:'Write a script that baselines running processes, kernel modules, open ports, and file hashes on a clean system. Then detect deliberate changes you introduce afterward.' },
    { id:'61', title:'Build a Tiny Fuzzer', desc:'Write a mutation-based fuzzer in Python and point it at a CLI tool you compiled with AddressSanitizer. Run 10,000+ iterations. Find and reproduce at least one crash.' },
    { id:'62', title:'USB Traffic Analysis', desc:'Capture USB traffic from a device you own (keyboard, mouse, or storage) using USBPcap or Linux usbmon. Decode at least one meaningful transaction from the packets.' },
    { id:'63', title:'Rogue AP in a Lab', desc:'Broadcast a common SSID using hostapd and observe which of your own devices auto-connect. Capture their first-burst traffic. Explain what a real attacker gains from this position.' },
    { id:'64', title:'Binary Diff a Security Patch', desc:'Download two versions of a tool where a security fix was made. Binary-diff them with Diaphora. Identify the exact changed function and explain the vulnerability from the diff alone.' },
    { id:'65', title:'Cowrie SSH Honeypot', desc:'Deploy Cowrie on a VPS, expose port 22, and run it for a week. Report: total login attempts, top credentials tried, top commands run, and any files attackers downloaded.' },
    { id:'66', title:'Keylogger + Infostealer Research', desc:'Build a basic keylogger on your own machine. Test which defensive tools detect it. Apply one obfuscation technique and note what changes. Fully remove and verify cleanup.' },
    { id:'67', title:'Smart Device Teardown', desc:'Physically disassemble a smart device you own. Identify all major ICs, find at least one debug interface (UART/JTAG), and document the communications protocol it uses.' },
    { id:'68', title:'Polymorphic File + VirusTotal Test', desc:'Write a benign program that produces a different hash each run. Submit five variants to VirusTotal. Note which engines detect it anyway. Write a YARA rule that catches all of them.' },
    { id:'69', title:'RAT / Backdoor / Malware Study Build', desc:'Build a minimal malware category from scratch in a fully air-gapped VM. Analyze it with a sandbox. Map every MITRE ATT&CK technique it uses. Document its detection signatures.' },
    { id:'70', title:'Advanced Malware Research', desc:'Study documented worm, ransomware, or kernel rootkit samples in a sandboxed VM with snapshots and no network. Produce a structured analysis from sandbox output and published research.' },
  ],
};
  const G = {
    human: { n: "Human Vector", r: "01 – 20" },
    high: { n: "High Level", r: "31 – 50" },
    low: { n: "Low Level", r: "51 – 70" }
  };
  const $ = (id) => document.getElementById(id);
  const keys = Object.keys(G);
  const total = keys.reduce((a, k) => a + TASKS[k].length, 0);
  let cat = null;

  $("tombs").innerHTML = keys.map((k) =>
    '<button class="tomb" data-c="' + k + '"><span class="tomb__arch" aria-hidden="true">\u2020</span><span class="tomb__name">' + G[k].n +
    '</span><span class="tomb__range">' + G[k].r + '</span><span class="tomb__count">' + TASKS[k].length + ' tasks</span></button>').join("");

  $("tiles").innerHTML = keys.map((k) => '<div class="tile"><b>' + TASKS[k].length + '</b><span>' + G[k].n + '</span></div>').join("") +
    '<div class="tile"><b>' + total + '</b><span>Souls in total</span></div>';
  $("bars").innerHTML = keys.map((k) => '<li><span class="lbl">' + G[k].n + '</span><span class="track"><i style="width:' + Math.round(TASKS[k].length / total * 100) + '%"></i></span><b>' + TASKS[k].length + '</b></li>').join("");

  const today = () => { const d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
  const getLock = () => { try { const s = JSON.parse(localStorage.getItem("graveyard_task") || "null"); return s && s.date === today() ? s : null; } catch (e) { return null; } };
  const setLock = (task, c) => { try { localStorage.setItem("graveyard_task", JSON.stringify({ date: today(), task: task, category: c })); } catch (e) {} };
  const lockUI = () => {
    $("go").disabled = true;
    $("note").textContent = "Task locked for today. Complete it first.";
    $("locked").classList.add("show");
    document.querySelectorAll(".tomb").forEach((t) => { t.disabled = true; });
  };
  const show = (task, c) => {
    $("tid").textContent = task.id; $("tcat").textContent = "// " + G[c].n.toLowerCase();
    $("ttitle").textContent = task.title; $("tdesc").textContent = task.desc;
    const el = $("card"); el.style.display = "block";
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("vis")));
    setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
  };
  document.querySelectorAll(".tomb").forEach((t) => t.addEventListener("click", () => {
    if (getLock()) return;
    document.querySelectorAll(".tomb").forEach((x) => x.classList.remove("sel"));
    t.classList.add("sel"); cat = t.dataset.c;
    $("go").disabled = false; $("note").textContent = G[cat].n + " selected, ready to summon";
  }));
  $("go").addEventListener("click", () => {
    if (!cat) return;
    const pool = TASKS[cat], task = pool[Math.floor(Math.random() * pool.length)];
    setLock(task, cat); show(task, cat); lockUI();
  });
  const l = getLock();
  if (l) { lockUI(); const el = document.querySelector('[data-c="' + l.category + '"]'); if (el) el.classList.add("sel"); show(l.task, l.category); }
})();
