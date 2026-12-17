# NEXO — Creator Workspace (0.4.0)

Python / PySide6 desktop workspace for Markdown notes, project boards, mind maps,
people profiles, reminders and a compact Windows overlay.

## Run
```bat
py -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
pip install keyboard
python main.py
```

## Build Windows EXE
Run `build.bat`, or use:
```bat
pip install pyinstaller
pyinstaller --noconfirm --clean --windowed --name NEXO --icon assets\nexo.ico --add-data "assets;assets" main.py
```
The build is created in `dist/NEXO/`.

## Branding
The application icon is in `assets/nexo.ico`; PNG and SVG source files are included.
Run `build.bat` on Windows to package the desktop application.

## Main features
- Persistent file explorer on the left; open files as tabs and reopen the explorer from the top bar.
- Markdown editor with visible gray heading markers, heading typography, automatic list continuation, Preview and Split view.
- Notes auto-save while typing.
- Independent `.nexo-board` files: each board owns its columns and tasks.
- Kanban columns can be created, renamed and deleted; cards move by drag-and-drop and edit on double-click.
- `.nexo-map` graph editor: movable/resizable nodes, node colors, context-menu creation/deletion, port-to-port links and configurable link styles; map changes auto-save.
- People profiles and social link recognition (VK, Telegram, Discord).
- System tray reminders and configurable global shortcut, with an application icon.
- Overlay with a persistent control dock, independently toggled floating panels, screen dimming, inline task editing and persistent Quick Notes.
- Quick Notes file is created automatically and configured in Settings.
- Right-click a board in the explorer and choose **Pin to overlay** to select the board shown in Next Tasks.

## Storage
The database is in `%APPDATA%/NEXO/nexo.db`.
The workspace defaults to `Documents/NEXO Workspace`.
Markdown notes remain ordinary `.md` files. NEXO project boards and maps use `.nexo-board` and `.nexo-map`.
Quick Notes are stored in a Markdown file; its path can be configured in Settings.

## Compatibility notes
Windows 10/11 is the target platform. The global shortcut uses the optional `keyboard`
package; some systems may require elevated permissions. Qt GUI behavior, global hotkeys,
multi-monitor dimming and PyInstaller output should be verified on the target Windows
machine. The source has been syntax-checked, but this environment does not have PySide6
installed for an end-to-end GUI launch test.


## 0.4.2 — overlay, notes, mind maps

- Next Tasks now has a five-row viewport with scrolling; Edit controls remain fully visible.
- Overlay panels can be dragged from their header and remember their last positions.
- Quick Notes and an open Markdown editor synchronize file changes through filesystem watchers.
- Mind-map links use persisted connection ports and orthogonal routing; full viewport redraw prevents drag trails.
- Mind-map and task colors use eight presets plus an Advanced color picker.
- File-tree context menus can create notes, boards, and mind maps; file types have distinct icons.
- Added a countdown / stopwatch panel with optional compact floating display.
- Task deadlines use a calendar/time picker and animated in-app notifications can be disabled in Settings.


## 0.4.3 — final polish

- Timer controls and the compact floating clock are now separate windows with independent saved positions; the floating clock can be dragged.
- Next Tasks polls the task database and refreshes when a task is edited from the main board.
- Markdown horizontal rules (`---`, `***`, `___`) render as a line in the editor while keeping Markdown source intact.
- Overlay dimmer uses a dedicated topmost transparent input-pass-through window and reappears when panels are reopened.
- Added independent setting for native Windows notifications.
- Deadline controls split date and time into separate fields.
- Mind-map connections can be selected, edited from their context menu, and deleted with Delete / Backspace.
- Added startup splash with app icon, version, and ArtProgs copyright.
- File context menu now separates empty-space creation actions from selected-file actions; Markdown files can be attached to Quick Notes.
- Added pinned mind-map tree and compact file browser / preview panels to the overlay.


### Build on Windows with PyInstaller

From the project root (the folder containing `main.py`):

```bat
python -m pip install -r requirements.txt
python -m pip install pyinstaller
pyinstaller --noconfirm --clean --windowed --name NEXO --icon "assets\\nexo.ico" --add-data "assets;assets" --add-data "VERSION;." main.py
```

The folder build is written to `dist\\NEXO\\`. The included `build.bat` runs these steps automatically.


## 0.4.4 — final fixes

- Overlay dimmer is restacked behind all visible overlay panels and the toolbar, including when panels are opened one by one.
- Ctrl+R reloads the active file; unsaved Markdown edits require confirmation before they are discarded.
- Added English / Russian language selection in Settings and localized the settings dialog, overlay controls, task dialog, board actions, splash version label, and key file menus. Restart NEXO after changing the language.
- Creating, editing, and deleting Next Tasks now immediately refreshes the matching open board tab.
- Deadline notifications use the task's saved card color for their accent.
- Notification lifetime is now driven by the same progress timer shown in the notification, so the toast cannot disappear before its progress indicator completes.
