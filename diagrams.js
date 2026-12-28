// Line-art block diagrams.
// Each diagram is a list of boxes and wires in its own coordinate space (viewBox).
// box:  [x, y, w, h, title, [sub lines], hot?]   hot = highlighted (the part I built)
// wire: [[x,y], [x,y], ...], label, labelX, labelY, options {both: arrow at both ends, dash, plain}
// bus:  [x, y1, y2, label, labelX, labelY]

{
const DIAGRAMS = {
  pi5: {
    w: 660, h: 300,
    boxes: [
      [10, 20, 160, 58, "Phone app", ["Flutter, Android / iOS"]],
      [10, 222, 160, 58, "2 CSI cameras", ["OV5647, IMX219"]],
      [240, 80, 190, 140, "Raspberry Pi 5", ["Yocto Linux", "pilot, lane detection", "YOLOX, collision warning"], true],
      [500, 10, 150, 58, "ESC + servo", ["motor, steering"]],
      [500, 121, 150, 58, "XIAO RP2040", ["Rust, watchdog, failsafe"], true],
      [500, 232, 150, 58, "ToF + Hall", ["VL53L0X, wheel speed"]]
    ],
    wires: [
      [[[170, 49], [205, 49], [205, 110], [240, 110]], "Wi-Fi", 176, 41],
      [[[170, 251], [205, 251], [205, 190], [240, 190]], "CSI", 176, 271],
      [[[430, 150], [500, 150]], "USB", 450, 142, { both: true }],
      [[[575, 121], [575, 68]], "PWM", 582, 100],
      [[[575, 232], [575, 179]], "I²C", 582, 210]
    ]
  },

  rcar: {
    w: 320, h: 390,
    boxes: [
      [20, 10, 260, 50, "CMOS camera", ["RAW Bayer frames"]],
      [10, 92, 280, 206, "", []],
      [30, 128, 110, 52, "ISP", ["RAW to image"], true],
      [160, 128, 110, 52, "IMP", ["vision accelerator"], true],
      [30, 200, 110, 52, "QNX", [""]],
      [160, 200, 110, 52, "Linux", ["kernel drivers"], true],
      [20, 326, 260, 52, "ADAS functions", ["detection, warnings"]]
    ],
    texts: [[26, 272, "Renesas R-Car SoC"], [26, 288, "multi-OS, ISO 26262 up to ASIL D"]],
    wires: [
      [[[85, 60], [85, 128]], "CSI-2", 92, 82],
      [[[140, 154], [160, 154]], "", 0, 0],
      [[[270, 154], [304, 154], [304, 352], [280, 352]], "", 0, 0]
    ]
  },

  kfx: {
    w: 640, h: 230,
    boxes: [
      [10, 20, 130, 52, "Xsens MTi IMU", ["motion sensing"]],
      [190, 10, 170, 72, "Backpan compensation", ["NXP Kinetis KV5x", "FreeRTOS"], true],
      [190, 148, 170, 72, "Control box", ["STM32L4", "LCD, knobs, SD card"], true],
      [470, 80, 160, 72, "Aurora app", ["Qt/QML, C++", "macOS, Windows, Linux"], true]
    ],
    buses: [[410, 22, 208, "CANopen", 382, 226]],
    wires: [
      [[[140, 46], [190, 46]], "", 0, 0],
      [[[360, 46], [410, 46]], "", 0, 0, { plain: true }],
      [[[360, 184], [410, 184]], "", 0, 0, { plain: true }],
      [[[410, 116], [470, 116]], "USB", 426, 108, { both: true }]
    ]
  },

  anc: {
    w: 640, h: 225,
    boxes: [
      [10, 20, 140, 52, "Reference mic", ["ambient noise"]],
      [10, 138, 140, 52, "Error mic", ["residual noise"]],
      [230, 30, 220, 150, "NXP MCX N947", ["FXLMS, 128 taps", "FIR on PowerQuad", "FreeRTOS, 150 MHz"], true],
      [510, 79, 120, 52, "Amp + speaker", ["anti-noise"]]
    ],
    wires: [
      [[[150, 46], [230, 46]], "SAI + EDMA", 156, 38],
      [[[150, 164], [230, 164]], "SAI", 176, 156],
      [[[450, 105], [510, 105]], "SAI", 466, 97],
      [[[570, 131], [570, 212], [80, 212], [80, 190]], "acoustic path", 280, 207, { dash: true }]
    ]
  },

  tel: {
    w: 640, h: 190,
    boxes: [
      [10, 50, 170, 90, "Raspberry Pi 4", ["C++ app", "GPS, vehicle data", "camera"], true],
      [250, 30, 200, 130, "Server in Docker", ["Nginx + TLS", "Flask REST API", "Janus WebRTC"], true],
      [520, 65, 110, 60, "Browser", ["video + data"]]
    ],
    wires: [
      [[[180, 95], [250, 95]], "HTTPS", 192, 87],
      [[[450, 95], [520, 95]], "WebRTC", 458, 87]
    ]
  },

  weev: {
    w: 640, h: 200,
    boxes: [
      [10, 20, 140, 56, "Battery / BMS", ["EV, solar storage"]],
      [10, 124, 140, 56, "Meters, sensors", ["field devices"]],
      [220, 40, 200, 120, "MCU gateway", ["data acquisition", "anomaly detection", "GPS, LTE modem"], true],
      [500, 70, 130, 64, "Cloud", ["analytics"]]
    ],
    wires: [
      [[[150, 48], [185, 48], [185, 72], [220, 72]], "CAN", 156, 40],
      [[[150, 152], [185, 152], [185, 128], [220, 128]], "Modbus", 154, 172],
      [[[420, 88], [500, 88]], "MQTT", 440, 80],
      [[[500, 116], [420, 116]], "OTA", 446, 132]
    ]
  }
};

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function box([x, y, w, h, title, lines, hot]) {
  let s = `<rect class="box${hot ? " hot" : ""}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`;
  s += `<text class="t1" x="${x + 12}" y="${y + 21}">${esc(title)}</text>`;
  (lines || []).forEach((t, i) => { s += `<text class="t2" x="${x + 12}" y="${y + 38 + i * 16}">${esc(t)}</text>`; });
  return s;
}

function wire([pts, label, lx, ly, opt = {}]) {
  const d = pts.map(p => p.join(",")).join(" ");
  const ends = opt.plain ? "" : ` marker-end="url(#ah)"${opt.both ? ' marker-start="url(#ah)"' : ""}`;
  let s = `<polyline class="wire" points="${d}"${opt.dash ? ' stroke-dasharray="4 4"' : ""}${ends}/>`;
  if (label) s += `<text class="lab" x="${lx}" y="${ly}">${esc(label)}</text>`;
  return s;
}

function bus([x, y1, y2, label, lx, ly]) {
  return `<line class="bus" x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/><text class="lab" x="${lx}" y="${ly}">${esc(label)}</text>`;
}

function render(name, title) {
  const g = DIAGRAMS[name];
  if (!g) return "";
  const defs = '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arrow" d="M0,0 L10,5 L0,10 z"/></marker></defs>';
  const body =
    (g.boxes || []).map(box).join("") +
    (g.buses || []).map(bus).join("") +
    (g.wires || []).map(wire).join("") +
    (g.texts || []).map(([x, y, t]) => `<text class="t2" x="${x}" y="${y}">${esc(t)}</text>`).join("");
  return `<svg class="dg" viewBox="0 0 ${g.w} ${g.h}" role="img" aria-label="${esc(title)}">${defs}${body}</svg>`;
}

function drawAll() {
  document.querySelectorAll("[data-diagram]").forEach(el => {
    const cap = el.closest("figure")?.querySelector("figcaption")?.textContent || "";
    el.innerHTML = render(el.dataset.diagram, cap);
  });
}

drawAll();
}
