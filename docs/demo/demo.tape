# Records docs/demo/demo.gif from made-up todos. From the repo root:
#
#   npm run build
#   export DEMO_HOME=$(mktemp -d)
#   HOME=$DEMO_HOME node docs/demo/seed.mjs
#   vhs docs/demo/demo.tape
#
# HOME is swapped for DEMO_HOME inside the recording, so real tada data never shows.

Output docs/demo/demo.gif

Set Shell bash
Set FontSize 15
Set Width 1100
Set Height 600
Set Padding 16
Set Framerate 15
Set TypingSpeed 60ms
Set Theme "Catppuccin Mocha"

Hide
Type 'alias tada="node $PWD/dist/cli/index.js"; export HOME="$DEMO_HOME"; cd "$HOME/acme-site"; clear'
Enter
Show

Type "tada"
Enter
Sleep 1.5s

# Today view
Type "3"
Sleep 1.2s

# Projects view: expand the first project
Type "5"
Sleep 0.6s
Enter
Sleep 1.2s

# Quick add with inline syntax, back in the inbox
Type "2"
Sleep 0.6s
Type "a"
Sleep 0.3s
Type "Call the printer about posters #errand !high @today"
Sleep 0.4s
Enter
Sleep 1.2s

# Complete a todo, then undo it
Type "j"
Sleep 0.4s
Type "d"
Sleep 1.2s
Type "u"
Sleep 1.5s

Type "q"
Sleep 0.5s
