param(
  [Parameter(Mandatory=$true)][string]$version
)

gh release create v$version --generate-notes
bun run version $version
bun run npm
cd npm
npm publish --access public
cd..