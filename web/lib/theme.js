export const THEME_KEY = "ui_theme";
export const THEME_MODES = ["light", "dark", "system"];
export const DEFAULT_THEME = { mode: "system" };

// Un seul thème de couleur (cuivre) : seul le mode clair / sombre / système se règle.
// Un ancien réglage (avec « preset ») ou un mode inconnu retombe sur une valeur valide.
function normalize(saved) {
  const mode = saved && typeof saved === "object" && THEME_MODES.includes(saved.mode) ? saved.mode : DEFAULT_THEME.mode;
  return { mode };
}

export function readTheme() {
  try {
    return normalize(JSON.parse(localStorage.getItem(THEME_KEY) || "{}"));
  } catch {
    return DEFAULT_THEME;
  }
}

export function applyTheme(theme) {
  const { mode } = normalize(theme);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = mode === "dark" || (mode === "system" && prefersDark);
  document.documentElement.classList.toggle("dark", isDark);
}

export function saveTheme(theme) {
  const next = normalize(theme);
  try {
    localStorage.setItem(THEME_KEY, JSON.stringify(next));
  } catch {
    // Stockage indisponible : le thème s'applique quand même pour cette visite.
  }
  applyTheme(next);
}

// Exécuté dans le <head> avant le premier rendu, pour éviter un flash de thème.
export const THEME_SCRIPT = `(function(){try{
var s=JSON.parse(localStorage.getItem('${THEME_KEY}')||'{}')||{};
var mode=s.mode==='light'||s.mode==='dark'?s.mode:'system';
var dark=mode==='dark'||(mode==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);
if(dark)document.documentElement.classList.add('dark');
}catch(e){}})();`;
