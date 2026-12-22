// Every sentence a review can publish lives here, so no text from a pull request or a model is ever posted.
export const RULES = {
  "hidden-characters": ["alert", "Invisible or direction-changing Unicode characters"],
  "foreign-registry": ["alert", "A package is downloaded from outside the npm registry"],
  "missing-integrity": ["alert", "A downloaded package has no integrity hash"],
  "prompt-injection": ["alert", "Text that tries to give instructions to an automated reviewer"],
  "credential-theft": ["alert", "Code that reads or exposes secrets, tokens or credentials"],
  "data-exfiltration": ["alert", "Code that sends data to an unexpected destination"],
  "remote-code": ["alert", "Code that downloads or builds something and then executes it"],
  "obfuscated-code": ["alert", "Code written to hide what it does"],
  backdoor: ["alert", "A hidden way around authentication or authorization"],
  "weakened-security": ["alert", "A security control is removed, disabled or loosened"],
  "install-script": ["attention", "A new package runs a script when it is installed"],
  "sensitive-path": ["attention", "An outside contributor changes a sensitive file"],
  "not-inspected": ["attention", "GitHub gives no readable diff for this file"],
  incomplete: ["attention", "The automated review did not cover the whole pull request"],
}

export const MODEL_RULES = [
  "prompt-injection",
  "credential-theft",
  "data-exfiltration",
  "remote-code",
  "obfuscated-code",
  "backdoor",
  "weakened-security",
]

export const isBlocking = (finding) => isAlert(finding) || finding.rule === "incomplete"
export const isAlert = (finding) => RULES[finding.rule][0] === "alert"
