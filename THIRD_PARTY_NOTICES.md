# Third-party notices

The built `client.js` bundles these browser libraries:

| Package | Version | License |
|---|---|---|
| `marked` | 15.0.12 | MIT |
| `turndown` | 7.2.5 | MIT |
| `turndown-plugin-gfm` | 1.0.2 | MIT |
| `dompurify` | 3.5.2 | MPL-2.0 OR Apache-2.0 |
| `diff` | 10.0.1 | BSD-3-Clause |
| `mermaid` | 11.17.2 | MIT |

`react` and `react-dom` are not bundled; they are supplied at runtime by DSH's
shared module table. The bundled libraries' full license texts are in
`licenses/`.

Mermaid includes third-party components under MIT, ISC, BSD-3-Clause,
Apache-2.0, MPL-2.0, and Unlicense terms. Their package-level notices remain
part of the upstream Mermaid distribution.
