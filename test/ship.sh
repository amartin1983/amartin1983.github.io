#!/bin/bash
# ship.sh "msg" files... : commit only these files, rebase on whatever other chats pushed, push
cd /home/claude/site; M="$1"; shift; git add -- "$@"; git -c user.name=Claude -c user.email=noreply@anthropic.com commit -qm "$M" -- "$@"
for i in 1 2 3 4; do git fetch -q origin main; B=$(git merge-base HEAD origin/main); git log $B..origin/main --format='other chat: %h %s'
 if ! git -c user.name=Claude -c user.email=noreply@anthropic.com rebase --autostash origin/main >/tmp/rb 2>&1; then echo CONFLICT; tail -4 /tmp/rb; exit 1; fi
 git push -q origin HEAD:main 2>/tmp/pe && { echo "LIVE $(git log -1 --format='%h %s')"; exit 0; }; sleep 3; done; cat /tmp/pe; exit 1
