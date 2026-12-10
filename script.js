/* ==========================================================================
   TerraBreeze — IITS Group 7 | Interactive Controls & Wiring Inspector
   ========================================================================== */

(function () {
  "use strict";

  const COMPONENTS = {
    terracotta: {
      badge: "Passive Evaporative Core",
      title: "Hollow Terracotta Tubes",
      category: "mechanical",
      summary:
        "Vertical rows of wet, unglazed hollow terracotta tubes housed inside the 132 cm × 90 cm aluminum frame. Natural porosity allows water to seep through the clay walls so moving air loses heat through evaporation.",
      connections: [
        { from: "Water Feed", pin: "Upper Manifold", to: "Hollow Terracotta Tubes (Porous Wall)" },
        { from: "Relay NO", pin: "Switched Load", to: "Circulation / Wetting Pump Supply" },
        { from: "Venturi Fins", pin: "Narrowed Throat", to: "Outer Wet Clay Surface" }
      ],
      specs: [
        { label: "Material", value: "Unglazed Terracotta Clay" },
        { label: "Frame Size", value: "132 cm × 90 cm Aluminum" },
        { label: "Mechanism", value: "Evaporative Heat Exchange" },
        { label: "Eco Impact", value: "Zero-CFC & Local Clay" }
      ],
      role:
        "Acts as the thermal sink of TerraBreeze: as warm classroom air accelerates around each wet terracotta cylinder, water evaporates from the clay pores and cools the outgoing breeze without compressor refrigeration."
    },
    fins: {
      badge: "Aerodynamic Constriction",
      title: "Venturi Fins (Cylindrical & Oval)",
      category: "mechanical",
      summary:
        "Cylindrical and oval air-intake fins positioned beside each terracotta tube. By narrowing the cross-sectional channel, they create the Venturi effect—accelerating incoming warm air and dropping static pressure across the clay.",
      connections: [
        { from: "Room Intake", pin: "High-Pressure Air", to: "Oval Fin Entry Channel" },
        { from: "Fin Throat", pin: "Low-Pressure / High-Speed", to: "Wet Terracotta Surface" },
        { from: "Outlet", pin: "Cooled Air", to: "Classroom Dispersion" }
      ],
      specs: [
        { label: "Geometry", value: "Cylindrical & Oval Profile" },
        { label: "Physics", value: "Venturi Effect (ΔP → ↑v)" },
        { label: "Transition", value: "Smooth Laminar-to-Diffused" },
        { label: "Mounting", value: "Vertical Array in Frame" }
      ],
      role:
        "Forces slow-moving, higher-pressure warm classroom air through a narrowed throat so airflow speeds up directly over the damp terracotta tubes, boosting convective and evaporative cooling efficiency."
    },
    esp32: {
      badge: "Microcontroller Unit",
      title: "ESP32 Controller",
      category: "electronics",
      summary:
        "Central microcontroller inside the top controller housing. Continuously samples classroom temperature and humidity from the DHT11 sensor and triggers the relay module when ambient heat crosses the comfort threshold.",
      connections: [
        { from: "Power Supply", pin: "5V → VIN & GND", to: "ESP32 Power Rails" },
        { from: "DHT11 Sensor", pin: "DATA → GPIO4", to: "Digital Input (3.3V Logic)" },
        { from: "ESP32", pin: "GPIO26 → IN", to: "Relay Module Trigger" }
      ],
      specs: [
        { label: "Logic Level", value: "3.3V DC" },
        { label: "Sensor Pin", value: "GPIO4 (DHT11 Data)" },
        { label: "Actuator Pin", value: "GPIO26 (Relay IN)" },
        { label: "Connectivity", value: "Built-in Wi-Fi / BLE" }
      ],
      role:
        "Automates TerraBreeze so water circulation or intake assist runs only when classrooms become warm, conserving power and water while optionally enabling live telemetry logging."
    },
    dht11: {
      badge: "Environmental Sensor",
      title: "DHT11 Temperature & Humidity Sensor",
      category: "electronics",
      summary:
        "Digital temperature and relative humidity sensor mounted to sample classroom ambient air. Sends calibrated digital readings over a single-wire bus to the ESP32.",
      connections: [
        { from: "ESP32 / Rail", pin: "3.3V → VCC", to: "DHT11 Power Pin" },
        { from: "DHT11", pin: "DATA → GPIO4", to: "ESP32 (with 10kΩ Pull-Up)" },
        { from: "Common Bus", pin: "GND → GND", to: "Shared Ground Reference" }
      ],
      specs: [
        { label: "Supply Voltage", value: "3.3V – 5V DC" },
        { label: "Temp Range", value: "0°C – 50°C (±2°C)" },
        { label: "Humidity Range", value: "20% – 90% RH (±5%)" },
        { label: "Interface", value: "Single-Wire Digital" }
      ],
      role:
        "Measures real-time classroom heat and humidity levels—providing both automatic trigger data for the ESP32 and measurable metrics to evaluate cooling performance and user comfort."
    },
    relay: {
      badge: "Power Switching Stage",
      title: "Relay Module (5V Opto-Isolated)",
      category: "electronics",
      summary:
        "Electromechanical relay module that electrically isolates the 3.3V ESP32 GPIO pin from the higher-current water circulation / intake assist load.",
      connections: [
        { from: "Power Supply", pin: "5V → VCC & GND", to: "Relay Coil Supply" },
        { from: "ESP32", pin: "GPIO26 → IN", to: "Optocoupler Control Signal" },
        { from: "Load Bus", pin: "COM → NO", to: "Wetting Pump / Assist Fan" }
      ],
      specs: [
        { label: "Coil Voltage", value: "5V DC" },
        { label: "Control Input", value: "3.3V / 5V TTL (IN)" },
        { label: "Contacts", value: "COM / NO / NC" },
        { label: "Isolation", value: "Opto-Isolated Driver" }
      ],
      role:
        "Protects the ESP32 microcontroller from inductive spikes and high load current while cleanly switching the terracotta wetting pump or airflow assist on and off."
    },
    psu: {
      badge: "Energy & Regulation",
      title: "Power Supply",
      category: "electronics",
      summary:
        "Low-voltage DC power supply stage feeding the top controller enclosure and load bus. Steps down and regulates power cleanly for both the 5V/3.3V control electronics and the switched cooling load.",
      connections: [
        { from: "DC Input", pin: "5V Regulated → VIN", to: "ESP32 & Relay VCC" },
        { from: "DC Load Rail", pin: "+V → Relay COM", to: "Switched Chamber Load" },
        { from: "Common Return", pin: "GND Bus", to: "ESP32, DHT11, Relay & Load" }
      ],
      specs: [
        { label: "Logic Rail", value: "5V DC Regulated" },
        { label: "Load Rail", value: "5V / 12V DC" },
        { label: "Efficiency", value: "Low-Wattage Classroom Draw" },
        { label: "Protection", value: "Common Ground + Fuse/Buck" }
      ],
      role:
        "Keeps operating electricity costs drastically lower than classroom air conditioning while delivering stable, safe DC voltage across all electronics."
    }
  };

  // DOM References
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");

  const compTabs = Array.from(document.querySelectorAll(".comp-tab"));
  const svgNodes = Array.from(document.querySelectorAll(".comp-node"));
  const tableRows = Array.from(document.querySelectorAll("#pinoutTableBody tr"));
  const filterPills = Array.from(document.querySelectorAll(".filter-pill"));
  const wireEls = Array.from(document.querySelectorAll("#wiringSchematic .wire, #wiringSchematic .pin-text"));

  const inspBadge = document.getElementById("inspBadge");
  const inspTitle = document.getElementById("inspTitle");
  const inspSummary = document.getElementById("inspSummary");
  const inspConnections = document.getElementById("inspConnections");
  const inspSpecs = document.getElementById("inspSpecs");
  const inspRole = document.getElementById("inspRole");

  const schematicSvg = document.getElementById("wiringSchematic");
  const relayToggleBtn = document.getElementById("relayToggleBtn");
  const relayToggleText = document.getElementById("relayToggleText");

  const ambientTempRange = document.getElementById("ambientTempRange");
  const ambientTempOut = document.getElementById("ambientTempOut");
  const simChannelState = document.getElementById("simChannelState");
  const simControllerState = document.getElementById("simControllerState");
  const simVelocity = document.getElementById("simVelocity");
  const simDropEstimate = document.getElementById("simDropEstimate");

  const lightbox = document.getElementById("diagramLightbox");
  const openLightboxBtn = document.getElementById("openLightboxBtn");
  const diagramImageBtn = document.getElementById("diagramImageBtn");
  const closeLightboxBtn = document.getElementById("closeLightboxBtn");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");

  let activeCompId = "terracotta";
  let relayEnergized = true;

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Menu
     ------------------------------------------------------------------------ */
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      primaryNav.classList.toggle("is-open", !expanded);
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("is-open");
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Prototype Diagram Lightbox
     ------------------------------------------------------------------------ */
  function setLightbox(open) {
    if (!lightbox) return;
    lightbox.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open && closeLightboxBtn) {
      closeLightboxBtn.focus();
    }
  }

  if (openLightboxBtn) openLightboxBtn.addEventListener("click", () => setLightbox(true));
  if (diagramImageBtn) diagramImageBtn.addEventListener("click", () => setLightbox(true));
  if (closeLightboxBtn) closeLightboxBtn.addEventListener("click", () => setLightbox(false));
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", () => setLightbox(false));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) {
      setLightbox(false);
    }
  });

  /* ------------------------------------------------------------------------
     3. Interactive Component & Wiring Inspector
     ------------------------------------------------------------------------ */
  function renderInspector(compId) {
    const data = COMPONENTS[compId];
    if (!data) return;

    inspBadge.textContent = data.badge;
    inspTitle.textContent = data.title;
    inspSummary.textContent = data.summary;
    inspRole.textContent = data.role;

    // Render Connections safely via DOM nodes
    inspConnections.replaceChildren();
    data.connections.forEach((conn) => {
      const li = document.createElement("li");
      const fromStrong = document.createElement("strong");
      fromStrong.textContent = conn.from;

      const sep1 = document.createTextNode(" → ");
      const pinCode = document.createElement("code");
      pinCode.textContent = conn.pin;

      const sep2 = document.createTextNode(` → ${conn.to}`);
      li.append(fromStrong, sep1, pinCode, sep2);
      inspConnections.appendChild(li);
    });

    // Render Specs safely via DOM nodes
    inspSpecs.replaceChildren();
    data.specs.forEach((spec) => {
      const box = document.createElement("div");
      box.className = "spec-item";

      const dt = document.createElement("dt");
      dt.textContent = spec.label;

      const dd = document.createElement("dd");
      dd.textContent = spec.value;

      box.append(dt, dd);
      inspSpecs.appendChild(box);
    });
  }

  function selectComponent(compId) {
    if (!COMPONENTS[compId]) return;
    activeCompId = compId;

    compTabs.forEach((tab) => {
      tab.classList.toggle("is-selected", tab.dataset.comp === compId);
    });

    svgNodes.forEach((node) => {
      node.classList.toggle("is-selected", node.dataset.comp === compId);
    });

    tableRows.forEach((row) => {
      row.classList.toggle("is-selected", row.dataset.comp === compId);
    });

    // Highlight wires connected to the selected component, dim unrelated ones
    wireEls.forEach((el) => {
      const connectedList = (el.dataset.connects || "").split(/\s+/);
      const isMatch = connectedList.includes(compId);
      el.classList.toggle("is-highlighted", isMatch);
      el.classList.toggle("is-dimmed", !isMatch);
    });

    renderInspector(compId);
  }

  compTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectComponent(tab.dataset.comp));
  });

  svgNodes.forEach((node) => {
    node.addEventListener("click", () => selectComponent(node.dataset.comp));
    node.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectComponent(node.dataset.comp);
      }
    });
  });

  tableRows.forEach((row) => {
    row.addEventListener("click", () => selectComponent(row.dataset.comp));
  });

  // Subsystem Filter Pills
  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.dataset.filter;
      filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle("is-active", active);
        p.setAttribute("aria-selected", String(active));
      });

      let firstVisibleId = null;
      compTabs.forEach((tab) => {
        const comp = COMPONENTS[tab.dataset.comp];
        const show = filter === "all" || comp.category === filter;
        tab.classList.toggle("is-hidden", !show);
        if (show && !firstVisibleId) {
          firstVisibleId = tab.dataset.comp;
        }
      });

      const currentComp = COMPONENTS[activeCompId];
      if (filter !== "all" && currentComp && currentComp.category !== filter && firstVisibleId) {
        selectComponent(firstVisibleId);
      }
    });
  });

  // Relay Load Simulation Toggle
  function updateRelayVisual(isOn) {
    relayEnergized = isOn;
    if (schematicSvg) {
      schematicSvg.classList.toggle("relay-off", !isOn);
    }
    if (relayToggleBtn && relayToggleText) {
      relayToggleBtn.classList.toggle("is-active", isOn);
      relayToggleBtn.setAttribute("aria-pressed", String(isOn));
      relayToggleText.textContent = isOn
        ? "ENERGIZED (Cooling Active)"
        : "STANDBY (Threshold Met)";
    }
  }

  if (relayToggleBtn) {
    relayToggleBtn.addEventListener("click", () => {
      updateRelayVisual(!relayEnergized);
    });
  }

  /* ------------------------------------------------------------------------
     4. Interactive Venturi Concept Slider
     ------------------------------------------------------------------------ */
  function updateVenturiDemo() {
    if (!ambientTempRange) return;
    const temp = Number(ambientTempRange.value);
    ambientTempOut.textContent = `${temp}°C`;

    const isHot = temp >= 30;
    if (isHot) {
      simChannelState.textContent = temp >= 34 ? "Peak Mindanao Heat Mode" : "Optimal Venturi Flow";
      simControllerState.textContent = "ESP32 → RELAY ON";
      simVelocity.textContent = temp >= 34 ? "Max Throat Acceleration" : "High (Venturi Boost)";
      simDropEstimate.textContent = "Evaporative Cooling Active";
    } else {
      simChannelState.textContent = "Passive Breeze Standby";
      simControllerState.textContent = "ESP32 → STANDBY";
      simVelocity.textContent = "Natural Draft";
      simDropEstimate.textContent = "Pump Paused (Power Saved)";
    }
    updateRelayVisual(isHot);
  }

  if (ambientTempRange) {
    ambientTempRange.addEventListener("input", updateVenturiDemo);
  }

  // Initialize default selection & state
  selectComponent("terracotta");
  updateVenturiDemo();
})();
