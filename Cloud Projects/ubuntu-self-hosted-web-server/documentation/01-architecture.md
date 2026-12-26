# 01 — System Architecture

## Objective

Host a custom website on Apache2 inside an Ubuntu virtual machine and make it reachable from an external network using an ngrok HTTPS endpoint.

## Components and responsibilities

| Component | Responsibility |
|---|---|
| Phone hotspot | Provides internet connectivity to the host laptop |
| Host laptop | Runs VirtualBox and provides compute resources |
| VirtualBox | Runs Ubuntu as a guest virtual machine |
| Bridged Adapter | Connects the guest network interface to the host's network path |
| Ubuntu | Guest operating system hosting the web server and tunnel agent |
| Apache2 | Accepts HTTP requests and serves files from its document root |
| ngrok agent | Creates an outbound tunnel from the VM to ngrok's edge |
| ngrok public endpoint | Provides the public HTTPS address and forwards requests through the tunnel |

## Request flow

1. A visitor opens the ngrok HTTPS URL.
2. The visitor establishes an HTTPS connection to ngrok's public endpoint.
3. The ngrok service forwards the request through the tunnel established by the ngrok agent.
4. The agent forwards the request to the local origin, configured as `http://localhost:80`.
5. Apache2 serves the requested resource from `/var/www/html`.
6. The response returns through the tunnel and ngrok endpoint to the visitor.

## TLS termination

In this implementation, public TLS terminates at ngrok. The forwarding target is local HTTP on port 80. Therefore, the visitor-to-ngrok segment uses HTTPS, while the local origin connection from the agent to Apache uses HTTP. This is a common tunnel configuration for a local development service, but it should be understood accurately when describing the security boundary.

## Availability dependencies

The website is reachable only while the host laptop is powered on, the VM is running, the VM has internet connectivity, Apache is active, and the ngrok tunnel is online.
