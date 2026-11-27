export const APP_SETTINGS = {
  name: "AVESON",
  fullName: "AVESON SOFTWARE PLATFORM",
  version: "1.0.0",

  defaultLanguage: "en",
  supportedLanguages: ["uz", "ru", "en"],

  platforms: [
    {
      id: "computer",
      name: "Computer",
      systems: ["Windows", "macOS", "Linux"]
    },
    {
      id: "android",
      name: "Android",
      systems: ["Android"]
    },
    {
      id: "partner-apps",
      name: "Partner Apps",
      external: true
    }
  ],

  design: {
    theme: "dark",
    background: "#070D19",
    card: "#0F1B30",
    accent: "#0EA5E9",
    secondaryAccent: "#38BDF8",
    text: "#F8FAFC",
    muted: "#94A3B8",
    border: "#1E293B"
  },

  sections: [
    "Featured Apps",
    "Top Downloads",
    "New Releases"
  ],

  contact: {
    email: "",
    website: "",
    telegram: ""
  }
};

export default APP_SETTINGS;

