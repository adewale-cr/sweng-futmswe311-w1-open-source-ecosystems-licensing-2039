# License Compliance Audit

**Exercise:** SWE311 Lab 1.1
**Audit date:** 19 December 2026
**Repository:** https://github.com/adewale-cr/sweng-futmswe311-w1-open-source-ecosystems-licensing-2039
**Method:** `cd swe311-lab01 && npx license-checker --summary` against the installed npm dependency tree.

## Dependency license summary

The audit found 76 package records in total: the root project plus 75 installed dependency packages. The summary includes the root project's Apache-2.0 metadata:

| License reported by `license-checker` | Package count |
| --- | ---: |
| MIT | 69 |
| ISC | 4 |
| Apache-2.0 | 2 |
| BSD-3-Clause | 1 |
| **Total** | **76** |

The three requested direct dependencies were checked from their installed package metadata:

| Direct dependency | Installed version | Declared license |
| --- | ---: | --- |
| express | 5.3.0 | MIT |
| lodash | 4.18.1 | MIT |
| mysql2 | 3.27.0 | MIT |

These are package metadata findings, not a substitute for checking each package's license text and notices before shipping. The transitive dependency tree can change when package versions change, so rerun the audit after dependency updates.

## License compatibility matrix

| License | Proprietary commercial use | Distribution obligations | Network-use obligation | Compatibility summary |
| --- | --- | --- | --- | --- |
| MIT | Generally permitted, including closed-source products | Include the copyright and license notices with copies or substantial portions | None specific to network use | Permissive; compatible with proprietary distribution if notices are retained. |
| Apache-2.0 | Generally permitted, including closed-source products | Provide the license, mark modified files, retain relevant notices, and include applicable NOTICE attributions | None specific to network use | Permissive and includes an express contributor patent grant, subject to its terms. |
| GPLv3 | Commercial activity is allowed, but distributing a covered derivative/combined work generally requires licensing that covered work under GPLv3 and providing corresponding source under GPL terms | Preserve notices and provide recipients the source and freedoms required by GPLv3 for covered works | No general source-offer requirement solely because an unmodified program is offered over a network | Often incompatible with keeping a distributed derivative/combined product proprietary; mere aggregation of separate works may be treated differently. |
| AGPLv3 | Commercial activity is allowed, but covered works remain under AGPLv3 | Distribution of covered works generally carries source and license obligations under AGPLv3 | Section 13 requires offering corresponding source to users who interact remotely with a modified version over a network | Raises both distribution and hosted-service obligations; whether proprietary code is part of a covered work depends on the integration and legal facts. |

## Commercial-product compatibility and AGPL implications

MIT and Apache-2.0 dependencies can generally be used in a proprietary commercial product. The product team still needs to retain required copyright/license notices; Apache-2.0 additionally requires attention to modified-file notices, applicable NOTICE attributions, and its patent terms. “Permissive” does not mean “no compliance work.”

GPLv3 and AGPLv3 permit commercial use, but their copyleft terms can conflict with a plan to distribute a proprietary derivative or combined work. Under GPLv3, distribution obligations generally apply to covered derivative/combined works, not automatically to every independent program shipped on the same medium. GPLv3 generally does not require publishing source merely because a program is run as a network service. The boundary between a covered work and separate works is fact-specific.

AGPL-3.0 adds a material hosted-service concern: under section 13, users interacting remotely with a modified AGPL-covered program must be offered the corresponding source of that version. Linking or embedding an AGPL library may also create a covered combined work, depending on the facts and applicable law; separating components into processes or services can help define independent components but is not a guaranteed legal safe harbor. Before adopting one, perform legal review and assess source-offer obligations, modifications, deployment architecture, data/API boundaries, notices, build/release processes, and whether replacement with a permissively licensed alternative is preferable.

## SPDX and project files

The repository's own source files identify Apache-2.0 using the standard SPDX line:

```text
// SPDX-License-Identifier: Apache-2.0
```

Verified in `index.js` and `swe311-lab01/index.js`. The complete Apache License 2.0 is in `LICENSE`; project attribution and third-party dependency guidance are in `NOTICE`. The npm package metadata is also marked `Apache-2.0`.
