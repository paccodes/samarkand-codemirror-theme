import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { Extension } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { tags } from "@lezer/highlight";

const lapisNight = "#141C26";
const deepLapis = "#10171F";
const kohl = "#0D131A";
const domeShadow = "#1B2632";
const lapisMist = "#1E2A38";
const glazedLapis = "#2A3D55";
const parchment = "#E4D9C3";
const agedParchment = "#C9BFAB";
const weatheredLimestone = "#6E7A80";
const fadedInk = "#76858A";
const firuzehTurquoise = "#46BDB2";
const turquoiseGlaze = "#6CC7BA";
const lapisLight = "#82A7DE";
const amethyst = "#B49BD6";
const kashanRose = "#D592A8";
const pomegranate = "#D9646E";
const garnet = "#E5606A";
const terracotta = "#E3846C";
const henna = "#C98B4F";
const saffron = "#E3B55E";
const wheat = "#D8C59A";
const bronze = "#B49A7C";
const pistachio = "#AFC488";
const cypressGreen = "#8FBF8A";

export const nightColors = {
  lapisNight,
  deepLapis,
  kohl,
  domeShadow,
  lapisMist,
  glazedLapis,
  parchment,
  agedParchment,
  weatheredLimestone,
  fadedInk,
  firuzehTurquoise,
  turquoiseGlaze,
  lapisLight,
  amethyst,
  kashanRose,
  pomegranate,
  garnet,
  terracotta,
  henna,
  saffron,
  wheat,
  bronze,
  pistachio,
  cypressGreen,
};

export const samarkandNightTheme = EditorView.theme(
  {
    "&": {
      backgroundColor: lapisNight,
      color: parchment,
    },
    ".cm-content": {
      caretColor: firuzehTurquoise,
    },
    ".cm-cursor, .cm-dropCursor": {
      borderLeftColor: firuzehTurquoise,
    },
    "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection":
      {
        backgroundColor: `${lapisLight}38`,
      },
    ".cm-panels": {
      backgroundColor: domeShadow,
      color: parchment,
    },
    ".cm-panels.cm-panels-top": {
      borderBottom: `1px solid ${kohl}`,
    },
    ".cm-panels.cm-panels-bottom": {
      borderTop: `1px solid ${kohl}`,
    },
    ".cm-searchMatch": {
      backgroundColor: `${saffron}26`,
    },
    ".cm-searchMatch.cm-searchMatch-selected": {
      backgroundColor: `${saffron}47`,
      outline: `1px solid ${saffron}B3`,
    },
    ".cm-activeLine": { backgroundColor: `${lapisMist}D9` },
    ".cm-selectionMatch": { backgroundColor: `${lapisLight}1A` },
    "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
      backgroundColor: `${saffron}24`,
      outline: `1px solid ${saffron}73`,
    },
    ".cm-gutters": {
      backgroundColor: lapisNight,
      color: weatheredLimestone,
      border: "none",
    },
    ".cm-activeLineGutter": {
      color: saffron,
      backgroundColor: lapisNight,
    },
    ".cm-foldPlaceholder": {
      backgroundColor: `${lapisLight}12`,
      color: weatheredLimestone,
      border: "none",
    },
    ".cm-tooltip": {
      backgroundColor: domeShadow,
      border: `1px solid ${kohl}`,
    },
    ".cm-tooltip .cm-tooltip-arrow:before": {
      borderTopColor: "transparent",
      borderBottomColor: "transparent",
    },
    ".cm-tooltip .cm-tooltip-arrow:after": {
      borderTopColor: domeShadow,
      borderBottomColor: domeShadow,
    },
    ".cm-tooltip-autocomplete": {
      "& > ul > li[aria-selected]": {
        backgroundColor: `${lapisLight}29`,
        color: parchment,
      },
    },
  },
  { dark: true },
);

export const samarkandNightHighlightStyle = HighlightStyle.define([
  { tag: tags.comment, color: fadedInk, fontStyle: "italic" },
  { tag: tags.lineComment, color: fadedInk, fontStyle: "italic" },
  { tag: tags.blockComment, color: fadedInk, fontStyle: "italic" },
  { tag: tags.docComment, color: fadedInk, fontStyle: "italic" },
  { tag: tags.name, color: parchment },
  { tag: tags.variableName, color: parchment },
  { tag: tags.typeName, color: lapisLight },
  { tag: tags.tagName, color: pomegranate },
  { tag: tags.propertyName, color: pistachio },
  { tag: tags.attributeName, color: saffron },
  { tag: tags.className, color: lapisLight },
  { tag: tags.labelName, color: lapisLight },
  { tag: tags.namespace, color: lapisLight },
  { tag: tags.macroName, color: saffron },
  { tag: tags.literal, color: turquoiseGlaze },
  { tag: tags.string, color: turquoiseGlaze },
  { tag: tags.docString, color: turquoiseGlaze },
  { tag: tags.character, color: terracotta },
  { tag: tags.attributeValue, color: turquoiseGlaze },
  { tag: tags.number, color: terracotta },
  { tag: tags.integer, color: terracotta },
  { tag: tags.float, color: terracotta },
  { tag: tags.bool, color: terracotta },
  { tag: tags.regexp, color: henna },
  { tag: tags.escape, color: henna },
  { tag: tags.color, color: terracotta },
  { tag: tags.url, color: turquoiseGlaze, textDecoration: "underline" },
  { tag: tags.keyword, color: amethyst },
  { tag: tags.self, color: amethyst, fontStyle: "italic" },
  { tag: tags.null, color: terracotta },
  { tag: tags.atom, color: terracotta },
  { tag: tags.unit, color: terracotta },
  { tag: tags.modifier, color: amethyst },
  { tag: tags.operatorKeyword, color: amethyst },
  { tag: tags.controlKeyword, color: pomegranate },
  { tag: tags.definitionKeyword, color: amethyst },
  { tag: tags.moduleKeyword, color: amethyst },
  { tag: tags.operator, color: bronze },
  { tag: tags.derefOperator, color: bronze },
  { tag: tags.arithmeticOperator, color: bronze },
  { tag: tags.logicOperator, color: bronze },
  { tag: tags.bitwiseOperator, color: bronze },
  { tag: tags.compareOperator, color: bronze },
  { tag: tags.updateOperator, color: bronze },
  { tag: tags.definitionOperator, color: bronze },
  { tag: tags.typeOperator, color: bronze },
  { tag: tags.controlOperator, color: bronze },
  { tag: tags.punctuation, color: bronze },
  { tag: tags.separator, color: bronze },
  { tag: tags.bracket, color: bronze },
  { tag: tags.angleBracket, color: bronze },
  { tag: tags.squareBracket, color: bronze },
  { tag: tags.paren, color: bronze },
  { tag: tags.brace, color: bronze },
  { tag: tags.content, color: parchment },
  { tag: tags.heading, color: pomegranate, fontWeight: "bold" },
  { tag: tags.heading1, color: pomegranate, fontWeight: "bold" },
  { tag: tags.heading2, color: pomegranate, fontWeight: "bold" },
  { tag: tags.heading3, color: pomegranate, fontWeight: "bold" },
  { tag: tags.heading4, color: pomegranate, fontWeight: "bold" },
  { tag: tags.heading5, color: pomegranate, fontWeight: "bold" },
  { tag: tags.heading6, color: pomegranate, fontWeight: "bold" },
  { tag: tags.contentSeparator, color: bronze },
  { tag: tags.list, color: saffron },
  { tag: tags.quote, color: wheat },
  { tag: tags.emphasis, color: kashanRose, fontStyle: "italic" },
  { tag: tags.strong, color: terracotta, fontWeight: "bold" },
  { tag: tags.link, color: lapisLight },
  { tag: tags.strikethrough, textDecoration: "line-through" },
  { tag: tags.monospace, color: turquoiseGlaze },
  { tag: tags.inserted, color: cypressGreen },
  { tag: tags.deleted, color: garnet },
  { tag: tags.changed, color: saffron },
  { tag: tags.invalid, color: garnet },
  { tag: tags.meta, color: amethyst },
  { tag: tags.documentMeta, color: amethyst },
  { tag: tags.annotation, color: kashanRose },
  { tag: tags.processingInstruction, color: bronze },
  { tag: tags.definition(tags.name), color: parchment },
  { tag: tags.constant(tags.name), color: terracotta },
  { tag: tags.function(tags.variableName), color: saffron },
  { tag: tags.function(tags.propertyName), color: saffron },
  { tag: tags.standard(tags.name), color: lapisLight },
  { tag: tags.local(tags.name), color: parchment },
  { tag: tags.special(tags.string), color: turquoiseGlaze },
  { tag: tags.special(tags.brace), color: pomegranate },
  { tag: tags.special(tags.variableName), color: parchment },
]);

export const samarkandNight: Extension = [
  samarkandNightTheme,
  syntaxHighlighting(samarkandNightHighlightStyle),
];
