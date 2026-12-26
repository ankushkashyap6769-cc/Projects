# 02 — Virtualization and Networking

## Virtualization

Oracle VirtualBox runs Ubuntu as a guest operating system on the laptop. The guest has its own virtual hardware, operating system, network interface, and services while sharing the host's physical resources.

## Bridged Adapter

The VM network adapter was configured as a Bridged Adapter. In bridged mode, VirtualBox connects the guest's virtual network interface to the host's network interface, allowing the guest to obtain an address from the network's DHCP service when the network supports this arrangement.

The Ubuntu interface observed during implementation was `enp0s3`, with a dynamically assigned IPv4 address of `10.178.69.49/24` at that time. This is a private address and may change. Do not treat it as a permanent address or publish it unless needed for a specific diagnostic explanation.

Useful commands:

```bash
ip -4 addr
ip route
```

## Why a private IP did not work from another network

Private IPv4 addresses are not globally routable on the public internet. A device on an unrelated network cannot normally connect directly to a private address assigned inside the hotspot network.

Mobile providers may also use Carrier-Grade NAT (CGNAT). With CGNAT, multiple subscribers can share public IPv4 addressing, and the subscriber generally cannot configure inbound port forwarding on the carrier's NAT gateway.

## Why the tunnel works

The ngrok agent initiates an outbound connection to ngrok. Because the connection is initiated from inside the VM, it can generally traverse ordinary NAT and CGNAT. Visitors connect to ngrok's public endpoint, and ngrok relays requests through the established tunnel to the local Apache service.

## Diagnostics

```bash
ip -4 addr
ip route
sudo ss -tlnp | grep ':80'
curl -I http://localhost
curl -I http://<VM_PRIVATE_IP>
```

Replace `<VM_PRIVATE_IP>` with the current address shown by `ip -4 addr`. Do not expect that private address to be reachable directly from unrelated external networks.
