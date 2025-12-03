const defaultConfig = {
  background_color: "#f8fafc",
  surface_color: "#ffffff",
  text_color: "#1e293b",
  primary_action_color: "#0f766e",
  secondary_action_color: "#2563eb",
  hospital_name: "MediCare Hospital",
  dashboard_title: "Dashboard Overview",
  nav_dashboard: "Dashboard",
  nav_patients: "Patients",
  nav_appointments: "Appointments",
  nav_staff: "Staff",
  font_family: "Inter",
  font_size: 16
};

// Navigation (delegated)
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', function() {
    const viewName = this.dataset.view;
    if (!viewName) return;

    // Update active state
    document.querySelectorAll('.nav-item').forEach(nav => {
      nav.classList.remove('active');
      nav.style.color = '#475569';
    });
    this.classList.add('active');
    this.style.color = (window.elementSdk && window.elementSdk.config && window.elementSdk.config.primary_action_color) || defaultConfig.primary_action_color;

    // Show selected view
    document.querySelectorAll('[id$="-view"]').forEach(view => {
      view.style.display = 'none';
    });
    const targetView = document.getElementById(`${viewName}-view`);
    if (targetView) {
      targetView.style.display = 'block';
    }
  });
});

async function onConfigChange(config) {
  const baseFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';
  const customFont = `${baseFont}, ${baseFontStack}`;
  const baseSize = config.font_size || defaultConfig.font_size;

  // Apply colors
  const app = document.getElementById('app');
  const header = document.querySelector('.app-header');
  const statCards = document.querySelectorAll('.stat-card');

  app.style.background = config.background_color || defaultConfig.background_color;
  header.style.background = config.primary_action_color || defaultConfig.primary_action_color;
  statCards.forEach(card => {
    card.style.background = config.surface_color || defaultConfig.surface_color;
  });

  // Update active nav color
  const activeNav = document.querySelector('.nav-item.active');
  if (activeNav) {
    activeNav.style.color = config.primary_action_color || defaultConfig.primary_action_color;
  }

  // Apply fonts
  document.body.style.fontFamily = customFont;

  // Apply font sizes
  const hospitalNameEl = document.getElementById('hospital-name');
  const dashboardTitleEl = document.getElementById('dashboard-title');
  if (hospitalNameEl) hospitalNameEl.style.fontSize = `${baseSize * 1.5}px`;
  if (dashboardTitleEl) dashboardTitleEl.style.fontSize = `${baseSize * 1.875}px`;

  // Apply text content
  document.getElementById('hospital-name').textContent = config.hospital_name || defaultConfig.hospital_name;
  document.getElementById('dashboard-title').textContent = config.dashboard_title || defaultConfig.dashboard_title;
  document.getElementById('nav-dashboard').textContent = config.nav_dashboard || defaultConfig.nav_dashboard;
  document.getElementById('nav-patients').textContent = config.nav_patients || defaultConfig.nav_patients;
  document.getElementById('nav-appointments').textContent = config.nav_appointments || defaultConfig.nav_appointments;
  document.getElementById('nav-staff').textContent = config.nav_staff || defaultConfig.nav_staff;
}

// Init via elementSdk (or fallback stub)
if (window.elementSdk) {
  window.elementSdk.init({
    defaultConfig,
    onConfigChange,
    mapToCapabilities: (config) => ({
      recolorables: [
        { get: () => config.background_color || defaultConfig.background_color, set: (value) => { config.background_color = value; window.elementSdk.setConfig({ background_color: value }); } },
        { get: () => config.surface_color || defaultConfig.surface_color, set: (value) => { config.surface_color = value; window.elementSdk.setConfig({ surface_color: value }); } },
        { get: () => config.text_color || defaultConfig.text_color, set: (value) => { config.text_color = value; window.elementSdk.setConfig({ text_color: value }); } },
        { get: () => config.primary_action_color || defaultConfig.primary_action_color, set: (value) => { config.primary_action_color = value; window.elementSdk.setConfig({ primary_action_color: value }); } },
        { get: () => config.secondary_action_color || defaultConfig.secondary_action_color, set: (value) => { config.secondary_action_color = value; window.elementSdk.setConfig({ secondary_action_color: value }); } }
      ],
      borderables: [],
      fontEditable: { get: () => config.font_family || defaultConfig.font_family, set: (value) => { config.font_family = value; window.elementSdk.setConfig({ font_family: value }); } },
      fontSizeable: { get: () => config.font_size || defaultConfig.font_size, set: (value) => { config.font_size = value; window.elementSdk.setConfig({ font_size: value }); } }
    }),
    mapToEditPanelValues: (config) => new Map([
      ["hospital_name", config.hospital_name || defaultConfig.hospital_name],
      ["dashboard_title", config.dashboard_title || defaultConfig.dashboard_title],
      ["nav_dashboard", config.nav_dashboard || defaultConfig.nav_dashboard],
      ["nav_patients", config.nav_patients || defaultConfig.nav_patients],
      ["nav_appointments", config.nav_appointments || defaultConfig.nav_appointments],
      ["nav_staff", config.nav_staff || defaultConfig.nav_staff]
    ])
  });
}
