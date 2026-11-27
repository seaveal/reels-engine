import { stripInline } from './highlight.js';

export const WIDTH = 1080;
export const HEIGHT = 1920;
export const FPS = 30;

export const COLORS = {
  yellow: '#FFFF00',
  white: '#FFFFFF',
  black: '#000000',
  // CTA « LISEZ LA LÉGENDE » des réels longs : crème/pêche chaud, PAS blanc pur.
  // Crème unique de la charte (Cyrille, 27/11/2026) : #FAF8F5 (mesuré à l'origine #F9E9DB sur les 3 originaux).
  // Même teinte que la flèche dessinée « → » de bas de page.
  cream: '#FAF8F5',
  // Format MESSAGE (bulles) — accent terracotta canonique H3C (#A8432B, « L'Écho
  // Incarné », print+écran alignés) pour la bulle ENVOYÉE ; gris sombre pour la REÇUE.
  terracotta: '#A8432B',
  bubbleIn: '#262626',
};

// Safe zone tunée 2026-05-23 sur références réelles :
// - top 0.17 (était 0.12) : passe sous le handle "@lecorpsnetrichejamais"
//   incrusté dans le fond noir-nuages.mp4 (sinon chevauchement titre/handle).
// - bottom 0.22 : conserve l'espace au-dessus de la légende IG + icônes.
// - left/right 0.10 : marges H symétriques, largeur utile 80 %.
// FORMAT COURT : INCHANGÉ (non-régression). Le format long a son propre SAFE_LONG.
export const SAFE = {
  left: 0.10,
  right: 0.10,
  top: 0.17,
  bottom: 0.22,
};

// --- Format LONG : SAFE zone MESURÉE sur les 3 réels originaux (v4, 2026-06-17) ---
// Re-mesure au pixel des bords gauche/droit du bloc de texte (PIL, bandes de lignes,
// handle exclu), proportions de 720x1280 :
//   marge gauche (body) : stoique 0.122 · verites 0.111 · ressentir 0.101-0.103
//   bord droit (body)   : stoique 0.861 · verites 0.904 · ressentir 0.903
//   début contenu : ~0.155-0.16 sous le handle (handle @ ~0.11)
//   fin contenu   : pages denses à ~0.84 (marge basse ~0.16)
// v3 avait left=0.09 : ⚠️ marge gauche RABOTÉE (regen body L≈0.091 vs orig médiane
// ~0.111). Cyrille : « restaure une marge gauche cohérente, non rabotée ». v4 :
//   left  0.11  (= MÉDIANE des marges gauches originales, non rabotée),
//   right 0.10  (bord droit util ~0.90 = médiane des bords droits originaux),
//   top   0.155 (le texte démarre juste sous le handle),
//   bottom 0.16 (les pages denses des originaux descendent à ~0.84).
// Largeur util = 0.79 (médiane des largeurs originales 0.74-0.80). Titre et corps
// partagent EXACTEMENT cette même boîte (safeBoxLong) → même grille G/D.
// Tout en PROPORTIONS → responsive : tient identique sur toute taille de téléphone.
export const SAFE_LONG = {
  left: 0.11,
  // right 0.14 (était 0.10, Cyrille 2026-06-25) : le texte s'arrête à x≈0.86, AVANT la
  // colonne d'icônes IG (like/commentaire/partage/enregistrer, moitié basse droite).
  // Plus aucun recouvrement des icônes ; resserre aussi un peu le texte (jugé trop gros).
  right: 0.14,
  top: 0.155,
  bottom: 0.16,
};

// SAFE ZONE icônes Instagram (like / commentaire / partage / enregistrer) :
// colonne VERTICALE côté DROIT, MOITIÉ BASSE de l'écran (y >= ICON_ZONE_TOP).
// Les icônes IG occupent en pratique le ~12-14 % le plus à droite. Sous cette
// bande (lower-right), AUCUN glyphe ne doit déborder au-delà de (1 - ICON_SAFE_RIGHT).
// Marge de sécurité responsive : 0.14 > emprise icônes → tient sur tous écrans.
// Les originaux laissent leur lower-right à x<=~0.86-0.90 ; on borne à 0.86.
export const ICON_SAFE_RIGHT = 0.14; // marge droite imposée dans la moitié basse
export const ICON_ZONE_TOP = 0.50;   // la colonne d'icônes commence à mi-hauteur

// SAFE ZONE basse (caption / handle / audio IG) : déjà couverte par SAFE_LONG.bottom
// (0.16 → le texte s'arrête à ~0.84, au-dessus de la légende qui démarre ~0.86+).

// POINT DE TAP DE LA LÉGENDE IG (« … plus » qui déplie la caption) — pour viser la
// flèche « LISEZ LA LÉGENDE » EXACTEMENT là où l'utilisateur tape.
// Mesuré sur la spec safe-zone Reels (Meta / Outfy / Kreatli, 1080x1920) :
//   - le bloc gauche username+caption+audio occupe le bas ~270-320 px,
//     démarrant à 60 px du bord gauche → caption ALIGNÉE À GAUCHE, pas centrée.
//   - la ligne caption « … plus » est ~200-230 px au-dessus du bas.
// => cible = bas-GAUCHE : x ≈ 184/1080 = 0.170 ; y ≈ (1920-215)/1920 = 0.888.
export const CAPTION_TAP_X = 0.170; // fraction de largeur (bord gauche caption)
export const CAPTION_TAP_Y = 0.888; // fraction de hauteur (ligne « … plus »)

// PASTILLE DE PROFIL (Cyrille 2026-06-24) : avatar @lecorpsnetrichejamais + anneau
// dégradé « story Instagram », overlay GLOBAL haut-gauche (tous formats, toute la
// durée). Tout en PROPORTIONS de la composition → responsive. Alignée en hauteur sur
// le handle déjà incrusté dans le fond (centré ~12 %) → en-tête « avatar + @handle ».
// Reste AU-DESSUS des safe zones de texte (court 0.17 / long 0.155) : pas de
// chevauchement avec le texte (bas pastille ≈ 0.085 + 0.0625 ≈ 0.147).
export const BADGE = {
  sizeRatio: 0.115, // diamètre extérieur (anneau compris) / largeur — ≈124 px @1080
  ringRatio: 0.05,  // épaisseur de l'anneau dégradé / diamètre extérieur
  gapRatio: 0.022,  // liseré sombre anneau↔photo / diamètre extérieur
  leftRatio: 0.05,  // marge gauche / largeur
  topRatio: 0.085,  // bord haut / hauteur (centre pastille ≈ hauteur du handle)
};

export const BACKGROUND_DURATION_SEC = 29;
export const BACKGROUND_DURATION_FRAMES = Math.round(BACKGROUND_DURATION_SEC * FPS);

export const FONT_FAMILY = 'Oswald';

export const FADE_SEC = 0.4;
export const STAGGER_GAP_SEC = 1.1;
export const STAGGER_LEAD_IN_SEC = 0.3;
export const ALL_AT_ONCE_DELAY_SEC = 0.3;
// Tail = temps statique après l'apparition complète. Calibré sur les références
// (votre-vie-amoureuse = 10s, quand-il-est-seul = 7.66s).
export const ALL_AT_ONCE_TAIL_SEC = 9.3;
export const STAGGER_TAIL_SEC = 3.5;
export const HAND_EMOJI_DELAY_AFTER_LAST_SEC = 0.4;

// --- Format LONG (layout:"long") — paging / replace. ADDITIF, n'affecte pas le court. ---
// Fade d'entrée d'une page (réutilise la sémantique FADE_SEC mais constante dédiée
// au cas où on veut un timing de page distinct du court).
export const PAGE_FADE_SEC = 0.4;

// LOI DE TIMING DÉRIVÉE DU CONTENU (calibrée sur les 3 réels originaux).
// La durée d'affichage d'une page ≈ son TEMPS DE LECTURE, donc proportionnelle
// au VOLUME DE TEXTE (caractères visibles), PAS au nombre de lignes ni à un fixe.
//
// Mesures (scene-change ffmpeg + confirmation visuelle, durée/chars par page) :
//   stoique  : 11.1s/344  13.1s/392  13.0s/416   -> ~30-32 char/s
//   verites  : 21.5s/541   6.4s/165               -> ~25-26 char/s
//   ressentir: 21.9s/567  19.2s/454  16.0s/367    -> ~23-26 char/s
//   => char/s observé : 22.9 → 32.0, moyenne 27.1 ; mots/s 4.1 → 5.3.
// Loi retenue (meilleur compromis durée TOTALE, RMSE 1.78 s/page) :
//   hold = clamp(chars / CHARS_PER_SEC, MIN, MAX)   sans base additive
//   (une base par page se compose avec le nb de pages et gonfle les totaux).
// Reconstitution des durées totales : stoique +15 %, verites -6 %, ressentir -10 %.
// (Le réel justifié « stoique » lit plus vite ~31 char/s ; aucune loi linéaire
//  unique ne colle les 3 à quelques % — surchargeable par page via hold_s.)
export const PAGE_CHARS_PER_SEC = 27;
export const PAGE_MIN_SEC = 4;
export const PAGE_MAX_SEC = 26;

// --- Format MESSAGE (layout:"message") — conversation reconstituée en bulles. ADDITIF,
// n'affecte ni le court ni le long. Chaque message : indicateur de frappe « … » puis la
// bulle apparaît (fondu + léger slide). Timeline absolue (pas de Series) : la durée totale
// = lead-in + Σ(frappe + reveal + lecture) + apparition CTA + tail statique.
export const MSG_LEAD_IN_SEC = 0.5;       // avant la première bulle
export const MSG_TYPING_SEC = 0.7;        // indicateur de frappe avant chaque bulle
export const MSG_REVEAL_SEC = 0.35;       // fondu/slide d'apparition de la bulle
export const MSG_MIN_READ_SEC = 1.0;      // lecture minimale d'une bulle
export const MSG_CHARS_PER_SEC = 22;      // vitesse de lecture d'une bulle (lue en contexte)
export const MSG_CTA_SEC = 1.6;           // apparition du CTA après la dernière bulle
export const MSG_TAIL_SEC = 2.8;          // temps statique final

// Durée d'un « créneau » message = frappe + reveal + lecture (proportionnelle au texte).
export const messageSlotSec = (m) => {
  const chars = String((m && m.text) || '').length;
  const read = Math.max(MSG_MIN_READ_SEC, chars / MSG_CHARS_PER_SEC);
  return MSG_TYPING_SEC + MSG_REVEAL_SEC + read;
};
// Instant de départ (frappe) de chaque message, en secondes.
export const messageStarts = (spec) => {
  const out = [];
  let acc = MSG_LEAD_IN_SEC;
  for (const m of (spec.messages ?? [])) { out.push(acc); acc += messageSlotSec(m); }
  return out;
};
export const computeMessageSec = (spec) => {
  const msgs = spec.messages ?? [];
  const body = msgs.reduce((a, m) => a + messageSlotSec(m), 0);
  return MSG_LEAD_IN_SEC + body + MSG_CTA_SEC + MSG_TAIL_SEC;
};

export const safeBox = (width, height) => ({
  x: Math.round(SAFE.left * width),
  y: Math.round(SAFE.top * height),
  width: Math.round(width * (1 - SAFE.left - SAFE.right)),
  height: Math.round(height * (1 - SAFE.top - SAFE.bottom)),
});

// Safe box du FORMAT LONG (marges mesurées sur originaux). Sépare le court (SAFE)
// du long (SAFE_LONG) → édition du long sans toucher le rendu court (non-régression).
// Renvoie aussi `iconSafeRight` (px) = marge droite à respecter dans la moitié basse
// pour ne pas passer sous la colonne d'icônes IG, et `iconZoneTopY` (px, absolu).
export const safeBoxLong = (width, height) => ({
  x: Math.round(SAFE_LONG.left * width),
  y: Math.round(SAFE_LONG.top * height),
  width: Math.round(width * (1 - SAFE_LONG.left - SAFE_LONG.right)),
  height: Math.round(height * (1 - SAFE_LONG.top - SAFE_LONG.bottom)),
  iconSafeRight: Math.round(ICON_SAFE_RIGHT * width),
  iconZoneTopY: Math.round(ICON_ZONE_TOP * height),
});

// Volume de texte VISIBLE d'une page = nombre de caractères (marqueurs [[ ]] / **
// retirés), espaces normalisés. Sert à la loi de timing (temps de lecture).
export const pageCharCount = (page) => {
  if (page && Array.isArray(page.blocks)) {
    // FORMAT LIST (numéroté/antithèse) : volume = numéro + blocs.
    const parts = [page.number || '', ...page.blocks, page.footer || ''];
    const txt = parts.map((t) => stripInline(t || '')).join(' ').replace(/\s+/g, ' ').trim();
    return txt.length;
  }
  const lines = (page && page.lines) ? page.lines : [];
  const txt = lines.map((l) => stripInline(l.text || '')).join(' ').replace(/\s+/g, ' ').trim();
  return txt.length;
};

// Durée auto d'une page du format long = TEMPS DE LECTURE, dérivé du volume de
// texte (caractères). hold_s explicite par page = override total (prime).
export const computePageHoldSec = (page) => {
  if (page && page.hold_s != null) return page.hold_s;
  const auto = pageCharCount(page) / PAGE_CHARS_PER_SEC;
  return Math.min(PAGE_MAX_SEC, Math.max(PAGE_MIN_SEC, auto));
};

// Durées (hold) de chaque page, dans l'ordre. Utilisé par le séquençage Remotion
// (chaque page occupe sa fenêtre [start, start+hold]) et par computeDurationSec.
export const computePageHolds = (spec) =>
  (spec.pages ?? []).map((p) => computePageHoldSec(p));

// FIX FIN (v4, 2026-06-17) — DERNIÈRE PAGE TENUE JUSQU'À LA DERNIÈRE FRAME.
// Bug v3 : la durée de composition = round(total_sec * FPS) tandis que chaque
// Series.Sequence = round(hold_sec * FPS). Quand la somme des frames arrondies par
// page est < round(total*FPS) (ex. ressentir : 1559 vs 1560), la ou les frames de
// fin n'ont AUCUNE Series.Sequence active → écran VIDE (fond + handle seul) en fin
// de réel. Fix : la composition dure EXACTEMENT la somme des frames de page. Ainsi
// la dernière page occupe la dernière frame, plus de queue vide. Les durées par page
// SONT les mêmes (loi de timing v2 inchangée) — seul l'arrondi total est aligné.
export const computePageHoldFrames = (spec) =>
  computePageHolds(spec).map((h) => Math.max(1, Math.round(h * FPS)));

export const computeDurationSec = (spec) => {
  if (spec.duration_s != null) return spec.duration_s;
  // FORMAT MESSAGE (bulles) : timeline absolue dérivée du volume de chaque bulle.
  if (spec.layout === 'message') return computeMessageSec(spec);
  // FORMAT LONG / LIST (paging) : somme des durées de page.
  if (spec.layout === 'long' || spec.layout === 'list') {
    const holds = computePageHolds(spec);
    const total = holds.reduce((a, b) => a + b, 0);
    return total > 0 ? total : PAGE_MIN_SEC;
  }
  // FORMAT COURT (inchangé).
  const n = (spec.segments ?? []).length;
  if (spec.reveal === 'staggered') {
    return STAGGER_LEAD_IN_SEC + STAGGER_GAP_SEC * Math.max(0, n - 1) + FADE_SEC + STAGGER_TAIL_SEC;
  }
  return ALL_AT_ONCE_DELAY_SEC + FADE_SEC + ALL_AT_ONCE_TAIL_SEC;
};

// Durée de composition EN FRAMES. FORMAT LONG : somme exacte des frames de page
// (= somme des durations des Series.Sequence) → pas de frame de fin orpheline.
// duration_s explicite (long ou court) prime. Court : dérivé de computeDurationSec.
export const computeDurationFrames = (spec) => {
  if (spec.duration_s == null && (spec.layout === 'long' || spec.layout === 'list')) {
    const frames = computePageHoldFrames(spec).reduce((a, b) => a + b, 0);
    return Math.max(1, frames);
  }
  return Math.max(1, Math.round(computeDurationSec(spec) * FPS));
};
