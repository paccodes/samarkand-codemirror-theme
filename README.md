<h2 align="center">Samarkand CodeMirror Color Theme</h2>

<div align="center">
  <img src="./assets/samarkand.png" width="256" >
</div>

A port of the [Samarkand VS Code color theme](https://github.com/paccodes/samarkand-vscode-theme), including both flavors `Night` and `Day`.

<div align="center">
  <h3>Night</h3>
  <img src="./assets/night.png" width="1024" >
</div>

<div align="center">
  <h3>Day</h3>
  <img src="./assets/day.png" width="1024" >
</div>

## API and usage

Both flavors expose the same API.

### Enable both the editor theme and the highlight style

```ts
samarkandNight: Extension;
samarkandDay: Extension;
```

```js
import { samarkandNight } from 'samarkand-codemirror-theme';

new EditorView({
  state: EditorState.create({
    extensions: [samarkandNight, ...]
    ...
  });
  ...
});
```

### Enable just the editor theme:

```ts
samarkandNightTheme: Extension;
samarkandDayTheme: Extension;
```

```js
import { samarkandNightTheme } from 'samarkand-codemirror-theme';

new EditorView({
  state: EditorState.create({
    extensions: [samarkandNightTheme, ...]
    ...
  });
  ...
});
```

### Enable just the highlight style:

```ts
samarkandNightHighlightStyle: HighlightStyle;
samarkandDayHighlightStyle: HighlightStyle;
```

```js
import { syntaxHighlighting } from "@codemirror/language";
import { samarkandNightHighlightStyle } from 'samarkand-codemirror-theme';

new EditorView({
  state: EditorState.create({
    extensions: [syntaxHighlighting(samarkandNightHighlightStyle), ...]
    ...
  });
  ...
});
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
