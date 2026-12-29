# Integration notes

The supplied SDK sample was not verified against official SDK documentation, so this package does **not** pretend to provide a working browser voice connection. Confirm the current package, authentication method, session-token flow and API with Sarvam before adding an SDK client.

The included Express server is a runnable webhook scaffold, but **webhook deliveries are disabled until a signing secret and header are configured**. The HMAC-SHA256 implementation is illustrative: confirm Sarvam's canonical signing algorithm, header and payload format before deployment. Do not bypass signature verification in production.

The agent ID and KB ID in config are references, not credentials. Do not expose your API key to browsers or GitHub.
