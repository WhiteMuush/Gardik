# Third-party notices

Gardik itself is licensed under the terms in `LICENSE`. This file lists
the third-party packages it depends on at runtime and their licenses, so a
redistribution under Section 3.d of that license carries the attribution
those packages require.

Generated from `package-lock.json`; do not edit by hand. Regenerate with
`npm run licenses:write`. Build-time-only dependencies are excluded: they
are not part of anything that ships.

Runtime packages: 539.

## Obligations worth knowing

**LGPL-3.0-or-later.** Used as a pre-built shared library (libvips, pulled in by sharp) that is loaded at runtime and never modified. The license reaches the library, not the application linking against it. Redistributing Gardik as software means passing along this notice and the library's own license text; running it as a hosted service triggers nothing.

**MPL-2.0.** File-level copyleft. Only changes made to the MPL-covered files themselves must be published under the MPL. Depending on these packages places no condition on Gardik's own source.

**EPL-2.0.** Weak copyleft at the module level, same shape as the MPL: modifications to the EPL-covered files are covered, surrounding code is not.

**CC-BY-4.0.** Attribution required when the covered material is redistributed. This file is that attribution.

## Packages by license

### MIT (392)

- @authenio/xml-encryption@6.0.2
- @babel/helper-string-parser@7.29.7
- @babel/helper-validator-identifier@7.29.7
- @babel/parser@7.29.9
- @babel/runtime@7.29.7
- @babel/types@7.29.8
- @base-ui/react@1.9.0
- @base-ui/utils@0.5.0
- @bcoe/v8-coverage@1.0.2
- @better-auth/core@1.7.27
- @better-auth/core@1.7.29
- @better-auth/drizzle-adapter@1.7.27
- @better-auth/kysely-adapter@1.7.27
- @better-auth/memory-adapter@1.7.27
- @better-auth/mongo-adapter@1.7.27
- @better-auth/passkey@1.7.27
- @better-auth/prisma-adapter@1.7.27
- @better-auth/sso@1.7.27
- @better-auth/telemetry@1.7.27
- @better-auth/utils@0.5.1
- @better-fetch/fetch@1.3.3
- @emnapi/runtime@1.11.3
- @esbuild/aix-ppc64@0.28.1
- @esbuild/android-arm64@0.28.1
- @esbuild/android-arm@0.28.1
- @esbuild/android-x64@0.28.1
- @esbuild/darwin-arm64@0.28.1
- @esbuild/darwin-x64@0.28.1
- @esbuild/freebsd-arm64@0.28.1
- @esbuild/freebsd-x64@0.28.1
- @esbuild/linux-arm64@0.28.1
- @esbuild/linux-arm@0.28.1
- @esbuild/linux-ia32@0.28.1
- @esbuild/linux-loong64@0.28.1
- @esbuild/linux-mips64el@0.28.1
- @esbuild/linux-ppc64@0.28.1
- @esbuild/linux-riscv64@0.28.1
- @esbuild/linux-s390x@0.28.1
- @esbuild/linux-x64@0.28.1
- @esbuild/netbsd-arm64@0.28.1
- @esbuild/netbsd-x64@0.28.1
- @esbuild/openbsd-arm64@0.28.1
- @esbuild/openbsd-x64@0.28.1
- @esbuild/openharmony-arm64@0.28.1
- @esbuild/sunos-x64@0.28.1
- @esbuild/win32-arm64@0.28.1
- @esbuild/win32-ia32@0.28.1
- @esbuild/win32-x64@0.28.1
- @floating-ui/core@1.8.0
- @floating-ui/dom@1.8.0
- @floating-ui/react-dom@2.1.9
- @floating-ui/utils@0.2.12
- @hexagon/base64@1.1.28
- @img/colour@1.1.0
- @jridgewell/resolve-uri@3.1.2
- @jridgewell/sourcemap-codec@1.6.0
- @jridgewell/trace-mapping@0.3.31
- @levischuck/tiny-cbor@0.2.11
- @next/env@16.4.6
- @next/swc-darwin-arm64@16.4.6
- @next/swc-darwin-x64@16.4.6
- @next/swc-linux-arm64-gnu@16.4.6
- @next/swc-linux-arm64-musl@16.4.6
- @next/swc-linux-x64-gnu@16.4.6
- @next/swc-linux-x64-musl@16.4.6
- @next/swc-win32-arm64-msvc@16.4.6
- @next/swc-win32-x64-msvc@16.4.6
- @noble/ciphers@1.3.0
- @noble/ciphers@2.2.0
- @noble/hashes@1.8.0
- @noble/hashes@2.3.0
- @noble/hashes@2.4.0
- @nodable/entities@3.1.0
- @oxc-project/types@0.160.0
- @peculiar/asn1-android@2.11.1
- @peculiar/asn1-cms@2.11.1
- @peculiar/asn1-csr@2.11.1
- @peculiar/asn1-ecc@2.11.1
- @peculiar/asn1-pfx@2.11.1
- @peculiar/asn1-pkcs8@2.11.1
- @peculiar/asn1-pkcs9@2.11.1
- @peculiar/asn1-rsa@2.11.1
- @peculiar/asn1-schema@2.11.1
- @peculiar/asn1-x509-attr@2.11.1
- @peculiar/asn1-x509@2.11.1
- @peculiar/utils@2.0.3
- @peculiar/x509@1.14.3
- @radix-ui/primitive@1.1.3
- @radix-ui/react-compose-refs@1.1.2
- @radix-ui/react-primitive@2.1.3
- @radix-ui/react-slot@1.2.3
- @radix-ui/react-toggle@1.1.10
- @radix-ui/react-use-controllable-state@1.2.2
- @radix-ui/react-use-effect-event@0.0.2
- @radix-ui/react-use-layout-effect@1.1.1
- @react-pdf/fns@3.1.3
- @react-pdf/font@4.1.2
- @react-pdf/hyphenate@0.1.0
- @react-pdf/image@3.1.2
- @react-pdf/layout@5.2.0
- @react-pdf/paginate@1.0.1
- @react-pdf/primitives@4.4.0
- @react-pdf/reconciler@2.0.0
- @react-pdf/render@4.7.0
- @react-pdf/renderer@4.9.0
- @react-pdf/stylesheet@6.3.2
- @react-pdf/svg@1.1.1
- @react-pdf/textkit@7.0.1
- @react-pdf/types@2.14.0
- @reduxjs/toolkit@2.12.0
- @rolldown/binding-android-arm-eabi@1.3.4
- @rolldown/binding-android-arm64@1.3.4
- @rolldown/binding-darwin-arm64@1.3.4
- @rolldown/binding-darwin-x64@1.3.4
- @rolldown/binding-freebsd-x64@1.3.4
- @rolldown/binding-linux-arm-gnueabihf@1.3.4
- @rolldown/binding-linux-arm64-gnu@1.3.4
- @rolldown/binding-linux-arm64-musl@1.3.4
- @rolldown/binding-linux-ppc64-gnu@1.3.4
- @rolldown/binding-linux-s390x-gnu@1.3.4
- @rolldown/binding-linux-x64-gnu@1.3.4
- @rolldown/binding-linux-x64-musl@1.3.4
- @rolldown/binding-openharmony-arm64@1.3.4
- @rolldown/binding-wasm32-wasi@1.3.4
- @rolldown/binding-win32-arm64-msvc@1.3.4
- @rolldown/binding-win32-x64-msvc@1.3.4
- @rolldown/pluginutils@1.1.1
- @simplewebauthn/browser@13.3.0
- @simplewebauthn/server@13.3.3
- @standard-schema/spec@1.1.0
- @standard-schema/utils@0.3.0
- @tanstack/react-store@0.11.2
- @tanstack/react-table@9.3.1
- @tanstack/store@0.11.2
- @tanstack/table-core@9.3.1
- @types/chai@5.2.3
- @types/d3-array@3.0.3
- @types/d3-array@3.2.2
- @types/d3-color@3.1.0
- @types/d3-color@3.1.3
- @types/d3-delaunay@6.0.1
- @types/d3-ease@3.0.2
- @types/d3-format@3.0.1
- @types/d3-geo@3.1.0
- @types/d3-interpolate@3.0.1
- @types/d3-interpolate@3.0.4
- @types/d3-path@3.1.1
- @types/d3-scale@4.0.2
- @types/d3-scale@4.0.9
- @types/d3-shape@3.1.7
- @types/d3-shape@3.2.0
- @types/d3-time-format@2.1.0
- @types/d3-time@3.0.0
- @types/d3-time@3.0.4
- @types/d3-timer@3.0.2
- @types/deep-eql@4.0.2
- @types/estree@1.0.9
- @types/geojson@7946.0.16
- @types/lodash@4.17.25
- @types/node@26.6.11
- @types/pg@8.23.1
- @types/react-dom@19.3.0
- @types/react@19.3.0
- @types/use-sync-external-store@0.0.6
- @visx/curve@4.0.1-alpha.0
- @visx/event@4.0.1-alpha.0
- @visx/grid@4.0.1-alpha.0
- @visx/group@4.0.1-alpha.0
- @visx/point@4.0.1-alpha.0
- @visx/responsive@4.0.1-alpha.0
- @visx/scale@4.0.1-alpha.0
- @visx/shape@4.0.1-alpha.0
- @vitest/coverage-v8@5.1.2
- @vitest/istanbul-lib-coverage@2.1.1
- @vitest/istanbul-lib-report@2.1.1
- @vitest/mocker@5.1.2
- @vitest/spy@5.1.2
- @xmldom/is-dom-node@1.0.1
- @xmldom/xmldom@0.8.15
- @xmldom/xmldom@0.9.12
- abs-svg-path@0.1.1
- ajv@8.20.0
- ansi-regex@5.0.1
- ansi-styles@4.3.0
- anynum@1.0.1
- assertion-error@2.0.1
- ast-v8-to-istanbul@1.0.8
- aws-ssl-profiles@1.1.2
- base64-js@0.0.8
- base64-js@1.5.1
- better-auth@1.7.27
- better-call@1.4.6
- better-result@2.10.0
- bidi-js@1.0.3
- bowser@2.15.1
- brotli@1.3.3
- c12@3.3.4
- camelcase@5.3.1
- chai@6.3.0
- chokidar@5.0.0
- classnames@2.5.1
- client-only@0.0.1
- clone@2.1.2
- clsx@2.1.1
- color-convert@2.0.1
- color-name@1.1.4
- color-name@2.1.1
- color-string@2.1.4
- confbox@0.2.4
- confbox@0.3.1
- cross-spawn@7.1.2
- csstype@3.2.3
- decamelize@1.2.0
- decimal.js-light@2.5.1
- defu@6.1.7
- destr@2.0.5
- dfa@1.2.0
- dijkstrajs@1.0.3
- effect@3.22.5
- emoji-regex-xs@1.0.0
- emoji-regex@8.0.0
- empathic@2.0.0
- env-paths@3.0.0
- es-module-lexer@2.3.2
- es-toolkit@1.47.0
- esbuild@0.28.1
- escape-html@1.0.3
- estree-walker@3.0.3
- eventemitter3@5.0.4
- events@3.3.0
- exsolve@1.1.3
- fast-check@3.23.2
- fast-decode-uri-component@1.0.1
- fast-deep-equal@3.1.3
- fast-equals@4.0.3
- fast-querystring@1.1.2
- fast-xml-builder@1.3.2
- fast-xml-parser@5.12.1
- fdir@6.5.0
- fflate@0.8.3
- find-my-way@9.9.0
- find-up@4.1.0
- fontkit@2.0.4
- fsevents@2.3.3
- generate-function@2.3.1
- get-port-please@3.2.0
- giget@3.3.1
- grammex@3.1.13
- graphmatch@1.1.1
- hsl-to-hex@1.0.0
- iconv-lite@0.7.3
- immer@11.1.11
- is-fullwidth-code-point@3.0.0
- is-property@1.0.2
- is-unsafe@2.0.3
- is-url@1.2.4
- jay-peg@1.1.1
- jiti@1.21.7
- jiti@2.7.0
- jose@6.2.19
- js-tokens@10.0.2
- js-tokens@4.0.0
- json-schema-traverse@1.0.0
- kysely@0.29.7
- ldapts@9.3.6
- linebreak@1.1.0
- locate-path@5.0.0
- lodash@4.18.1
- loose-envify@1.4.0
- lru.min@1.1.5
- magic-string@1.4.5
- magicast@0.5.5
- media-engine@2.0.0
- mysql2@3.24.3
- named-placeholders@1.1.6
- nanoid@3.3.18
- nanostores@1.5.5
- napi-windows-process-start-time@0.1.0
- next@16.4.6
- normalize-svg-path@1.1.0
- object-assign@4.1.1
- obug@3.0.0
- ohash@2.0.12
- p-limit@2.3.0
- p-locate@4.1.0
- p-try@2.2.0
- pako@0.2.9
- parse-svg-path@0.1.2
- path-exists@4.0.0
- path-expression-matcher@1.6.2
- path-key@3.1.1
- pathe@2.0.3
- pdfkit@0.20.1
- perfect-debounce@2.1.0
- pg-cloudflare@1.4.1
- pg-connection-string@2.14.1
- pg-pool@3.14.0
- pg-protocol@1.16.1
- pg-types@2.2.0
- pg@8.23.1
- pgpass@1.0.5
- picomatch@4.0.4
- picomatch@4.0.7
- pkg-types@2.4.0
- png-js@2.0.0
- pngjs@5.0.0
- postcss-value-parser@4.2.0
- postcss@8.5.23
- postgres-array@2.0.0
- postgres-array@3.0.4
- postgres-bytea@1.0.1
- postgres-date@1.0.7
- postgres-interval@1.2.0
- prop-types@15.8.1
- proper-lockfile@4.1.2
- pure-rand@6.1.0
- pvtsutils@1.3.6
- pvutils@1.2.0
- qrcode@1.5.4
- queue@6.0.2
- rc9@3.1.0
- react-dom@19.3.1
- react-draggable@4.6.0
- react-grid-layout@2.3.0
- react-is@16.13.1
- react-is@19.2.6
- react-redux@9.3.0
- react-resizable@3.2.0
- react-resizable@4.0.2
- react@19.3.1
- readdirp@5.1.1
- recharts@3.11.3
- redux-thunk@3.1.0
- redux@5.0.1
- remeda@2.33.4
- require-directory@2.1.1
- require-from-string@2.0.2
- reselect@5.2.0
- reselect@5.3.0
- resize-observer-polyfill@1.5.1
- restructure@3.0.2
- ret@0.5.0
- retry@0.12.0
- rolldown@1.3.4
- rou3@0.9.2
- safe-regex2@5.1.1
- safer-buffer@2.1.2
- samlify@2.15.1
- scheduler@0.25.0-rc-603e6108-20241029
- scheduler@0.28.0
- set-cookie-parser@3.2.1
- shebang-command@2.0.0
- shebang-regex@3.0.0
- sql-escaper@1.5.1
- std-env@3.10.0
- std-env@4.3.0
- string-width@4.2.3
- strip-ansi@6.0.1
- strnum@2.5.1
- styled-jsx@5.1.6
- tailwind-merge@3.7.2
- tiny-inflate@1.0.3
- tiny-invariant@1.3.3
- tinybench@6.2.5
- tinyexec@1.3.1
- tinyglobby@0.2.17
- tinyrainbow@3.2.0
- tldts-core@7.4.20
- tldts@7.4.19
- tsx@4.23.15
- tsyringe@4.10.0
- tw-animate-css@1.4.0
- undici-types@8.9.0
- unicode-properties@1.4.1
- unicode-trie@2.0.0
- use-sync-external-store@1.7.0
- valibot@1.4.2
- vite@8.4.0
- vitest@5.1.2
- why-is-node-running@3.2.1
- wrap-ansi@6.2.0
- xml-crypto@6.4.0
- xml-escape@1.1.0
- xml-naming@0.3.0
- xml@1.0.1
- xpath@0.0.33
- xpath@0.0.35
- xtend@4.0.2
- yargs@15.4.1
- yoga-layout@3.2.1
- zeptomatch@2.1.0
- zod@4.6.7

### Apache-2.0 (65)

- @aws-sdk/client-identitystore@3.1182.0
- @aws-sdk/core@3.981.2
- @aws-sdk/credential-provider-env@3.972.86
- @aws-sdk/credential-provider-http@3.972.89
- @aws-sdk/credential-provider-ini@3.973.33
- @aws-sdk/credential-provider-login@3.972.94
- @aws-sdk/credential-provider-node@3.972.100
- @aws-sdk/credential-provider-process@3.972.86
- @aws-sdk/credential-provider-sso@3.973.30
- @aws-sdk/credential-provider-web-identity@3.972.92
- @aws-sdk/nested-clients@3.998.5
- @aws-sdk/signature-v4-multi-region@3.996.52
- @aws-sdk/token-providers@3.1177.0
- @aws-sdk/types@3.975.1
- @aws-sdk/xml-builder@3.972.43
- @aws/lambda-invoke-store@0.3.0
- @electric-sql/pglite-socket@0.1.3
- @electric-sql/pglite-tools@0.3.3
- @electric-sql/pglite@0.4.3
- @img/sharp-darwin-arm64@0.35.5
- @img/sharp-darwin-x64@0.35.5
- @img/sharp-freebsd-wasm32@0.35.5
- @img/sharp-linux-arm64@0.35.5
- @img/sharp-linux-arm@0.35.5
- @img/sharp-linux-ppc64@0.35.5
- @img/sharp-linux-riscv64@0.35.5
- @img/sharp-linux-s390x@0.35.5
- @img/sharp-linux-x64@0.35.5
- @img/sharp-linuxmusl-arm64@0.35.5
- @img/sharp-linuxmusl-x64@0.35.5
- @img/sharp-webcontainers-wasm32@0.35.5
- @playwright/test@1.65.1
- @prisma/adapter-pg@7.10.1
- @prisma/client-runtime-utils@7.10.1
- @prisma/client@7.10.1
- @prisma/config@7.10.1
- @prisma/debug@7.10.1
- @prisma/debug@7.2.0
- @prisma/driver-adapter-utils@7.10.1
- @prisma/engines-version@8.1.0-1.d1b3f377ca835d73fd50954a5e22128b9ebdd6b8
- @prisma/engines@7.10.1
- @prisma/fetch-engine@7.10.1
- @prisma/get-platform@7.10.1
- @prisma/get-platform@7.2.0
- @prisma/query-plan-executor@7.2.0
- @prisma/streams-local@0.1.11
- @prisma/studio-core@0.33.0
- @smithy/core@3.41.1
- @smithy/credential-provider-imds@4.5.2
- @smithy/fetch-http-handler@5.8.1
- @smithy/node-http-handler@4.14.2
- @smithy/signature-v4@5.7.5
- @smithy/types@4.20.0
- @swc/helpers@0.5.23
- baseline-browser-mapping@2.11.20
- class-variance-authority@0.7.1
- detect-libc@2.1.2
- expect-type@1.4.0
- long@5.3.2
- playwright-core@1.65.1
- playwright@1.65.1
- prisma@7.10.1
- reflect-metadata@0.2.2
- sharp@0.35.5
- typescript@5.9.3

### ISC (41)

- @prisma/dev@0.24.17
- cliui@6.0.0
- d3-array@3.2.1
- d3-array@3.2.4
- d3-color@3.1.0
- d3-delaunay@6.0.2
- d3-format@3.1.0
- d3-format@3.1.2
- d3-geo@3.1.0
- d3-interpolate@3.0.1
- d3-path@3.1.0
- d3-scale@4.0.2
- d3-shape@3.2.0
- d3-time-format@4.1.0
- d3-time@3.1.0
- d3-timer@3.0.2
- delaunator@5.1.0
- foreground-child@3.3.1
- get-caller-file@2.0.5
- graceful-fs@4.2.11
- hsl-to-rgb-for-reals@1.1.1
- hyphen@1.6.6
- inherits@2.0.4
- internmap@2.0.3
- isexe@2.0.0
- lucide-react@1.85.0
- pg-int8@1.0.1
- picocolors@1.1.1
- require-main-filename@2.0.0
- semver@7.8.5
- set-blocking@2.0.0
- signal-exit@3.0.7
- signal-exit@4.1.0
- split2@4.2.0
- strict-event-emitter-types@2.0.0
- svg-arc-to-cubic-bezier@3.2.0
- which-module@2.0.1
- which@2.0.2
- y18n@4.0.3
- yaml@2.9.1
- yargs-parser@18.1.3

### MPL-2.0 (12)

- lightningcss-android-arm64@1.33.0
- lightningcss-darwin-arm64@1.33.0
- lightningcss-darwin-x64@1.33.0
- lightningcss-freebsd-x64@1.33.0
- lightningcss-linux-arm-gnueabihf@1.33.0
- lightningcss-linux-arm64-gnu@1.33.0
- lightningcss-linux-arm64-musl@1.33.0
- lightningcss-linux-x64-gnu@1.33.0
- lightningcss-linux-x64-musl@1.33.0
- lightningcss-win32-arm64-msvc@1.33.0
- lightningcss-win32-x64-msvc@1.33.0
- lightningcss@1.33.0

### LGPL-3.0-or-later (10)

- @img/sharp-libvips-darwin-arm64@1.3.4
- @img/sharp-libvips-darwin-x64@1.3.4
- @img/sharp-libvips-linux-arm64@1.3.4
- @img/sharp-libvips-linux-arm@1.3.4
- @img/sharp-libvips-linux-ppc64@1.3.4
- @img/sharp-libvips-linux-riscv64@1.3.4
- @img/sharp-libvips-linux-s390x@1.3.4
- @img/sharp-libvips-linux-x64@1.3.4
- @img/sharp-libvips-linuxmusl-arm64@1.3.4
- @img/sharp-libvips-linuxmusl-x64@1.3.4

### BSD-3-Clause (6)

- asn1js@3.1.0
- bcryptjs@3.0.3
- d3-ease@3.0.2
- deepmerge-ts@8.0.2
- fast-uri@3.1.9
- source-map-js@1.2.2

### Apache-2.0 AND LGPL-3.0-or-later (3)

- @img/sharp-win32-arm64@0.35.5
- @img/sharp-win32-ia32@0.35.5
- @img/sharp-win32-x64@0.35.5

### Unlicense (2)

- postgres@3.4.7
- robust-predicates@3.0.3

### 0BSD (2)

- tslib@1.14.1
- tslib@2.8.1

### Apache-2.0 AND LGPL-3.0-or-later AND MIT (1)

- @img/sharp-wasm32@0.35.5

### MIT AND ISC (1)

- @visx/vendor@4.0.0-alpha.0

### CC-BY-4.0 (1)

- caniuse-lite@1.0.30001829

### BSD-2-Clause (1)

- dotenv@17.4.2

### EPL-2.0 (1)

- elkjs@0.11.1

### MIT AND ISC AND BSD-3-Clause (1)

- victory-vendor@38.1.1
