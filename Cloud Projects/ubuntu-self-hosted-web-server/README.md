# Ubuntu Self-Hosted Web Server

A self-hosted web server running Apache2 on Ubuntu inside Oracle VirtualBox and exposed to the public internet through an ngrok HTTPS tunnel.

## Project overview

This project demonstrates Linux server administration, virtualization, bridged networking, HTTP hosting, reverse tunnelling, TLS/HTTPS, basic web-server hardening.

The Ubuntu virtual machine runs a Apache server the website locally on TCP port 80. The ngrok agent, running inside Ubuntu, establishes an outbound tunnel to ngrok. Visitors use the HTTPS forwarding URL assigned by ngrok.

> **Important:** The ngrok hostname is assigned by ngrok. The free endpoint is subject to ngrok's plan limits and policies. The tunnel is available only while the VM, internet connection, and ngrok process are running. This is a learning/development deployment, not a production hosting design.

## Architecture

```mermaid
flowchart TD
    A[External visitor / mobile data] -->|HTTPS| B[ngrok public endpoint]
    B <-->|Established outbound tunnel| C[ngrok agent in Ubuntu VM]
    C -->|HTTP localhost:80| D[Apache2]
    D --> E[Website files in /var/www/html]
    F[Phone hotspot] --- G[Host laptop]
    G --- H[VirtualBox bridged network]
    H --- C
```

TLS is provided at the public ngrok endpoint. In this configuration, ngrok forwards traffic to Apache over local HTTP on port 80. This protects the visitor-to-ngrok connection; it does not mean that Apache itself is serving local HTTPS.

## Technology stack

- **Host:** Laptop connected through a phone hotspot
- **Hypervisor:** Oracle VirtualBox
- **Guest OS:** Ubuntu 26.04.1 LTS (as observed during implementation)
- **Network mode:** VirtualBox Bridged Adapter
- **Web server:** Apache HTTP Server (apache2)
- **Tunnel:** ngrok agent, Free plan
- **Website:** HTML and CSS
- **Version control:** Git on Windows
- **Remote repository:** GitHub

## Implemented features

- Ubuntu virtual machine with bridged networking
- Apache2 serving a custom HTML page
- Public access through an ngrok-assigned HTTPS hostname
- Basic Apache response-header hardening
- Directory-listing check using a temporary test directory
- External connectivity test using mobile data with Wi-Fi disabled

## Prerequisites

- A laptop capable of running VirtualBox
- Oracle VirtualBox and an Ubuntu VM
- Internet access (the implementation used a phone hotspot)
- Apache2 installed in Ubuntu
- A free ngrok account and ngrok agent
- Git installed on Windows
- A GitHub account

## Deployment summary

### 1. Verify Apache

In the Ubuntu VM:

```bash
sudo systemctl status apache2
sudo systemctl is-enabled apache2
curl -I http://localhost
```

The service should be active and enabled. The local HTTP request should return a successful response (normally `200 OK` for the project homepage).

### 2. Identify the VM address

```bash
ip -4 addr
```

The implementation used the `enp0s3` interface. Its address was dynamically assigned, so do not assume it will remain the same after reconnecting to the hotspot or restarting the VM.

### 3. Verify Apache listens on port 80

```bash
sudo ss -tlnp | grep ':80'
```

### 4. Start the ngrok tunnel

After installing ngrok and configuring the account token securely:

```bash
ngrok http 80
```

Use the HTTPS forwarding address printed by ngrok. Do not publish the authentication token. The assigned hostname may differ between tunnel sessions depending on the account and endpoint configuration.

### 5. Test from an external network

- Keep Ubuntu, Apache, and ngrok running.
- Copy the HTTPS forwarding URL.
- Disable Wi-Fi on a phone and use mobile data, or use another independent network.
- Open the forwarding URL in a browser.
- Confirm that the custom homepage loads.

## Security notes

- Never commit ngrok authentication tokens, credentials, private keys, or local configuration containing secrets.
- Do not place sensitive files in `/var/www/html`.
- Keep the Ubuntu system and packages updated.
- Expose only the service needed for the demonstration.
- Review ngrok's current free-plan limits and acceptable-use terms.
- A public URL is accessible to other people who obtain it. Do not host private data.
- The basic headers configured in this project are defence-in-depth measures, not a complete security programme.

## Repository contents

- `website/` — source HTML/CSS for the hosted page
- `documentation/` — architecture, networking, Apache, tunnel, and testing notes
- `screenshots/` — implementation evidence (add your own screenshots)

## Limitations

- The server depends on the host laptop, VirtualBox VM, hotspot, and internet connection remaining available.
- ngrok's free plan has usage and feature limits that may change.
- This setup is intended for learning and demonstration, not high availability or production workloads.
- The public HTTPS connection terminates at ngrok; the local origin connection in this setup is HTTP.
- No custom domain was purchased for this project.

## Future improvements

- Run the tunnel as a managed system service with careful secret handling.
- Add access control if the website should not be public.
- Add monitoring and structured access/error-log review.
- Deploy the same application on a cloud VM and compare the networking model.
- Add automated configuration checks and deployment scripts.

## Screenshots

Add genuine screenshots from your implementation to `screenshots/`. Remove or blur authentication tokens, account identifiers, machine IDs, personal information, and any other sensitive details before committing them.

## Author

Add your preferred public name and profile links here if you want them displayed in the repository.
