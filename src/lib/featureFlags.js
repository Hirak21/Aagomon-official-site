const parseBooleanFlag = (rawValue, defaultValue) => {
  if (rawValue === 'true' || rawValue === true) return true;
  if (rawValue === 'false' || rawValue === false) return false;
  return defaultValue;
};

// Essential Loop 1–2 operations run enabled in production; unbuilt future
// stubs and upcoming Loop 3/3.5 connectors stay hidden behind env feature
// flags so no dead "Coming Soon" screens or non-functional stubs render.
export const FEATURE_FLAGS = {
  agentTickets: parseBooleanFlag(import.meta.env.VITE_ENABLE_AGENT_TICKETS, true),
  arrivalPin: parseBooleanFlag(import.meta.env.VITE_ENABLE_ARRIVAL_PIN, true),
  comingSoonRoadmap: parseBooleanFlag(import.meta.env.VITE_ENABLE_COMING_SOON_STUBS, false),
  whatsappAgent: parseBooleanFlag(import.meta.env.VITE_ENABLE_WHATSAPP_AGENT, false),
  websiteConnector: parseBooleanFlag(import.meta.env.VITE_ENABLE_WEBSITE_CONNECTOR, false),
  otaIcalSync: parseBooleanFlag(import.meta.env.VITE_ENABLE_OTA_ICAL, false),
};

export const isFeatureEnabled = (flagName, overrides = null) => {
  if (overrides && Object.prototype.hasOwnProperty.call(overrides, flagName)) {
    return Boolean(overrides[flagName]);
  }
  return Boolean(FEATURE_FLAGS[flagName]);
};
