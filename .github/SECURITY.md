# Security Policy

## Supported versions

Security fixes ship in the latest release only, listed on the [Releases page](https://github.com/WhiteMuush/Gardik/releases). Upgrade to it to receive them.

The `latest` image is rescanned every day and rebuilt from the latest release every week, and the same day when the scan finds a high or critical vulnerability that has a fix, so pulling it again picks up operating system patches without a new release. How dependencies and the image are kept patched is described in [Security automation](../docs/security-automation.md).

## Reporting a vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities.

Report them privately via [GitHub Security Advisories](https://github.com/WhiteMuush/Gardik/security/advisories/new).

Include:

- A description of the vulnerability
- Steps to reproduce
- Potential impact

You will receive a response within 72 hours. If confirmed, a patch will be released as soon as possible.
