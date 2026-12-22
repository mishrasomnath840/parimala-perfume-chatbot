# Security Policy

## Reporting a Vulnerability

If you discover a security issue in this project, please **do not** open a public issue with sensitive details.

Instead, report it privately to:
- **GitHub Security Advisories:** Open a private report under the repository's **Security → Advisories** tab, or contact via [GitHub (@mishrasomnath840)](https://github.com/mishrasomnath840).

Please include:
- A brief description of the vulnerability
- Steps to reproduce the issue
- Any suggested fix or mitigation (optional)

## Scope

This is a client-side static React + Vite web application with no backend server, database, or stored credentials. Common in-scope concerns include:
- Cross-site scripting (XSS) in rendered chatbot or policy content
- Dependency vulnerabilities in `package-lock.json`
- Accidental exposure of secrets or personal information

## Supported Versions

Only the latest commit on the `main` branch is actively maintained.
