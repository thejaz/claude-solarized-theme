# Claude Solarized theme

Solarized colors for the Claude desktop app. It follows the app's own light or dark setting: cream in light mode, deep blue-green in dark mode.

The colors are Ethan Schoonover's [Solarized](https://ethanschoonover.com/solarized/) palette. The plugin collects no data, sends nothing anywhere, and keeps no settings: it only sets the app's colors when a session starts.

## Install

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `thejaz/claude-solarized-theme`, then Add plugin.

At the prompt of a terminal session:

```
/plugin install claude-solarized-theme --marketplace thejaz/claude-solarized-theme
```

From a shell:

```
claude plugin install claude-solarized-theme --marketplace thejaz/claude-solarized-theme
```

## Turn it off

Switch it off in the app's plugin list, or uninstall it there. The open session goes back to the app's own colors right away. Since the app has one theme per session, this also clears a theme another plugin may have set.

## What does not change

Permission prompts, questions, and the message box keep the app's own look.
