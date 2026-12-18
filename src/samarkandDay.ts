import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { Extension } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { tags } from "@lezer/highlight";

const desertSunset = "#E3CFC0";
const desertSand = "#DAC6B6";
const dune = "#D2BEAE";
const parchmentLight = "#E7D9CE";
const sandHaze = "#D9C5B5";
const turquoiseWash = "#B8C0B2";
const lapisInk = "#172331";
const slateInk = "#3B4855";
const weatheredStone = "#6C6355";
const wornBasalt = "#5A5347";
const fadedSepia = "#625A4C";
const ivory = "#F2E8DE";
const deepTurquoise = "#006F69";
const turquoiseTile = "#0E6158";
const lapis = "#2A5794";
const amethyst = "#684694";
const kashanRose = "#8A3D5B";
const pomegranate = "#9F2B3A";
const garnet = "#A52432";
const terracotta = "#97371D";
const henna = "#7E4418";
const burntSaffron = "#725100";
const umber = "#705031";
const bronze = "#5A4A37";
const pistachioDeep = "#3E601B";
const cypress = "#2C6233";

export const dayColors = {
  desertSunset,
  desertSand,
  dune,
  parchmentLight,
  sandHaze,
  turquoiseWash,
  lapisInk,
  slateInk,
  weatheredStone,
  wornBasalt,
  fadedSepia,
  ivory,
  deepTurquoise,
  turquoiseTile,
  lapis,
  amethyst,
  kashanRose,
  pomegranate,
  garnet,
  terracotta,
  henna,
  burntSaffron,
  umber,
  bronze,
  pistachioDeep,
  cypress,
};

export const samarkandDayTheme = EditorView.theme(
  {
    "&": {
      backgroundColor: desertSunset,
      color: lapisInk,
    },
    ".cm-content": {
      caretColor: deepTurquoise,
    },
    ".cm-cursor, .cm-dropCursor": {
      borderLeftColor: deepTurquoise,
    },
    "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection":
      {
        backgroundColor: `${lapis}38`,
      },
    ".cm-panels": {
      backgroundColor: parchmentLight,
      color: lapisInk,
    },
    ".cm-panels.cm-panels-top": {
      borderBottom: `1px solid ${dune}`,
    },
    ".cm-panels.cm-panels-bottom": {
      borderTop: `1px solid ${dune}`,
    },
    ".cm-searchMatch": {
      backgroundColor: `${burntSaffron}26`,
    },
    ".cm-searchMatch.cm-searchMatch-selected": {
      backgroundColor: `${burntSaffron}47`,
      outline: `1px solid ${burntSaffron}B3`,
    },
    ".cm-activeLine": { backgroundColor: `${sandHaze}D9` },
    ".cm-selectionMatch": { backgroundColor: `${lapis}1A` },
    "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
      backgroundColor: `${burntSaffron}24`,
      outline: `1px solid ${burntSaffron}73`,
    },
    ".cm-gutters": {
      backgroundColor: desertSunset,
      color: weatheredStone,
      border: "none",
    },
    ".cm-activeLineGutter": {
      color: burntSaffron,
      backgroundColor: desertSunset,
    },
    ".cm-foldPlaceholder": {
      backgroundColor: `${lapis}12`,
      color: weatheredStone,
      border: "none",
    },
    ".cm-tooltip": {
      backgroundColor: parchmentLight,
      border: `1px solid ${dune}`,
    },
    ".cm-tooltip .cm-tooltip-arrow:before": {
      borderTopColor: "transparent",
      borderBottomColor: "transparent",
    },
    ".cm-tooltip .cm-tooltip-arrow:after": {
      borderTopColor: parchmentLight,
      borderBottomColor: parchmentLight,
    },
    ".cm-tooltip-autocomplete": {
      "& > ul > li[aria-selected]": {
        backgroundColor: `${lapis}29`,
        color: lapisInk,
      },
    },
  },
  { dark: false },
);

export const samarkandDayHighlightStyle = HighlightStyle.define([
  { tag: tags.comment, color: fadedSepia, fontStyle: "italic" },
  { tag: tags.lineComment, color: fadedSepia, fontStyle: "italic" },
  { tag: tags.blockComment, color: fadedSepia, fontStyle: "italic" },
  { tag: tags.docComment, color: fadedSepia, fontStyle: "italic" },
  { tag: tags.name, color: lapisInk },
  { tag: tags.variableName, color: lapisInk },
  { tag: tags.typeName, color: lapis },
  { tag: tags.tagName, color: pomegranate },
  { tag: tags.propertyName, color: pistachioDeep },
  { tag: tags.attributeName, color: burntSaffron },
  { tag: tags.className, color: lapis },
  { tag: tags.labelName, color: lapis },
  { tag: tags.namespace, color: lapis },
  { tag: tags.macroName, color: burntSaffron },
  { tag: tags.literal, color: turquoiseTile },
  { tag: tags.string, color: turquoiseTile },
  { tag: tags.docString, color: turquoiseTile },
  { tag: tags.character, color: terracotta },
  { tag: tags.attributeValue, color: turquoiseTile },
  { tag: tags.number, color: terracotta },
  { tag: tags.integer, color: terracotta },
  { tag: tags.float, color: terracotta },
  { tag: tags.bool, color: terracotta },
  { tag: tags.regexp, color: henna },
  { tag: tags.escape, color: henna },
  { tag: tags.color, color: terracotta },
  { tag: tags.url, color: turquoiseTile, textDecoration: "underline" },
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
  { tag: tags.content, color: lapisInk },
  { tag: tags.heading, color: pomegranate, fontWeight: "bold" },
  { tag: tags.heading1, color: pomegranate, fontWeight: "bold" },
  { tag: tags.heading2, color: pomegranate, fontWeight: "bold" },
  { tag: tags.heading3, color: pomegranate, fontWeight: "bold" },
  { tag: tags.heading4, color: pomegranate, fontWeight: "bold" },
  { tag: tags.heading5, color: pomegranate, fontWeight: "bold" },
  { tag: tags.heading6, color: pomegranate, fontWeight: "bold" },
  { tag: tags.contentSeparator, color: bronze },
  { tag: tags.list, color: burntSaffron },
  { tag: tags.quote, color: umber },
  { tag: tags.emphasis, color: kashanRose, fontStyle: "italic" },
  { tag: tags.strong, color: terracotta, fontWeight: "bold" },
  { tag: tags.link, color: lapis },
  { tag: tags.strikethrough, textDecoration: "line-through" },
  { tag: tags.monospace, color: turquoiseTile },
  { tag: tags.inserted, color: cypress },
  { tag: tags.deleted, color: garnet },
  { tag: tags.changed, color: burntSaffron },
  { tag: tags.invalid, color: garnet },
  { tag: tags.meta, color: amethyst },
  { tag: tags.documentMeta, color: amethyst },
  { tag: tags.annotation, color: kashanRose },
  { tag: tags.processingInstruction, color: bronze },
  { tag: tags.definition(tags.name), color: lapisInk },
  { tag: tags.constant(tags.name), color: terracotta },
  { tag: tags.function(tags.variableName), color: burntSaffron },
  { tag: tags.function(tags.propertyName), color: burntSaffron },
  { tag: tags.standard(tags.name), color: lapis },
  { tag: tags.local(tags.name), color: lapisInk },
  { tag: tags.special(tags.string), color: turquoiseTile },
  { tag: tags.special(tags.brace), color: pomegranate },
  { tag: tags.special(tags.variableName), color: lapisInk },
]);

export const samarkandDay: Extension = [
  samarkandDayTheme,
  syntaxHighlighting(samarkandDayHighlightStyle),
];
