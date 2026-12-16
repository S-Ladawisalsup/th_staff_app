#!/bin/sh
# Publish dist/ to the gh-pages branch.
# gh-pages pushes from its own clone, which does not read this repo's local
# git config, so pass this repo's credential helper (if any) through the env.
set -e
helper="$(git config --local credential.helper || true)"
if [ -n "$helper" ]; then
  GIT_CONFIG_PARAMETERS="'credential.helper=$helper'"
  export GIT_CONFIG_PARAMETERS
fi
exec npx gh-pages -d dist "$@"
