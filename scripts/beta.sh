#!/usr/bin/env bash
# The beta site, https://beta.solafide.dev: this site with drafts of ChurchKit's guides in it.
#
#   scripts/beta.sh BRANCH [BRANCH ...]     branches of solafide-dev/church-kit, put together for this alone
#
# It is built in a scratch folder and sent to the repository solafide-dev/beta, which holds nothing but the
# built site. The live site and this folder are not touched. Every page says that it is a draft, and search
# engines are asked to stay away; anybody who has the address can read it.
set -euo pipefail
here=$(cd "$(dirname "$0")/.." && pwd)
work=$(mktemp -d)
git clone -q https://github.com/solafide-dev/church-kit.git "$work/kit"
cd "$work/kit"
git config user.name beta; git config user.email beta@solafide.dev
git checkout -q -b beta "origin/$1"
for branch in "${@:2}"; do git merge -q --no-edit -X ours "origin/$branch"; done
git clone -q "$here" "$work/site"
cd "$work/site"
ln -s "$here/node_modules" node_modules
export BETA="$1"
DOCS_LOCAL="solafide-dev/church-kit=$work/kit" node scripts/pull-docs.mjs
npx astro build && npx pagefind --site dist > /dev/null
echo beta.solafide.dev > dist/CNAME
touch dist/.nojekyll
printf 'User-agent: *\nDisallow: /\n' > dist/robots.txt
[ -n "${DRY:-}" ] && { echo "$work/site/dist"; exit; }
git clone -q -b main https://github.com/solafide-dev/beta.git "$work/beta"
cd "$work/beta"
git rm -rq --ignore-unmatch . 
cp -r "$work/site/dist/." .
git add -A
git -c user.name="Sola Fide" -c user.email=beta@solafide.dev commit -q -m "Drafts: $*" || { echo "nothing new"; exit; }
git push -q origin HEAD:main
echo "sent: https://beta.solafide.dev"
