# 04 — ngrok Tunnel and HTTPS

## Purpose

ngrok provides a public endpoint and forwards requests through an outbound tunnel to a local service. This avoids requiring a public IP address or inbound port forwarding on the mobile hotspot connection.

## Account and installation

A free ngrok account was created and the ngrok agent was installed inside the Ubuntu VM using ngrok's official Linux installation instructions.

Official resources:

- https://ngrok.com/
- https://ngrok.com/docs/
- https://ngrok.com/downloads/linux

Installation instructions and package repository details can change. Use the current official documentation rather than relying on copied repository commands indefinitely.

## Authentication token

The ngrok agent was authenticated using the account token:

```bash
ngrok config add-authtoken <YOUR_NGROK_AUTHTOKEN>
```

The placeholder above is not a real token. Never commit the real token, paste it into public issues, or include it in screenshots. Keep it in the local ngrok configuration managed by the agent.

Check configuration with:

```bash
ngrok config check
```

## Start the tunnel

With Apache running on port 80:

```bash
ngrok http 80
```

The terminal displays a public forwarding address and its local origin. The HTTPS URL is assigned by ngrok. Copy the actual URL from the running session; do not assume a sample URL is yours.

## External access test

1. Keep the Ubuntu VM and ngrok process running.
2. Copy the HTTPS forwarding URL.
3. Disconnect the test phone from Wi-Fi.
4. Enable mobile data.
5. Open the HTTPS URL in the phone browser.
6. Confirm that the custom Apache homepage appears.

## HTTPS and certificate behaviour

ngrok provides HTTPS at its public endpoint and manages the certificate for the ngrok hostname. In this project's configuration, the agent forwards requests to `http://localhost:80`. TLS therefore terminates at ngrok; the origin connection from the agent to Apache is local HTTP.

Useful checks:

```bash
curl -I https://<YOUR_NGROK_HOSTNAME>
curl -Iv https://<YOUR_NGROK_HOSTNAME>
```

Replace the placeholder with the current forwarding hostname. A successful TLS verification in curl confirms that the client trusts the certificate presented for that hostname.

## Operational limitations

- The free plan has limits and policies that may change; check the current ngrok dashboard and documentation.
- The tunnel stops being available when the ngrok process exits or the VM/network becomes unavailable.
- A free assigned hostname is not the same as a custom domain owned by the project author.
- Free endpoints may display an ngrok interstitial warning page for browser visitors.
- Do not use this development tunnel as a substitute for a production deployment with appropriate access control, monitoring, availability, and security review.
