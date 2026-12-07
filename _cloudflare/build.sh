#!/bin/sh
# LP と、github.io と共通の規約などを dist/ に組み立てる。規約などの元はリポジトリの直下の1つだけ。
set -eu
cd "$(dirname "$0")"
rm -rf dist
mkdir -p dist
cp ../_lp/index.html dist/
cp -R ../_lp/assets dist/
cp ../privacy-policy.html ../terms.html ../tokushoho.html ../app-ads.txt dist/
cp -R ../config dist/
