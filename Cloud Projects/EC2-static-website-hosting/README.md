# Static Website on AWS EC2

A static website hosted with Apache2 on an Ubuntu EC2 instance.

![Live website](ScreenShots/04-Website-Live-Running.png)

## Objective
Learn to launch, secure and manage a cloud server, and deploy a website to it manually.

## Architecture
```mermaid
flowchart LR
    U[User browser] -->|HTTP 80| SG[Security Group]
    SG --> EC2[EC2: Ubuntu + Apache2]
    EC2 --> W["/var/www/html"]
    A[Admin] -->|SSH 22, my IP only| SG
```

## Tech Stack
| Component | Choice |
|---|---|
| Cloud | AWS EC2 (t3.micro) |
| OS | Ubuntu Server LTS |
| Web server | Apache2 |
| Website | Static web files |

## Setup
1. Create an AWS budget alert.
2. Launch an Ubuntu `t3.micro` instance with a key pair.
3. Add these inbound rules:

| Type | Port | Source |
|---|---|---|
| SSH | 22 | My IP |
| HTTP | 80 | 0.0.0.0/0 |

4. Connect to the server:
   ```bash
   chmod 400 /path/to/key.pem
   ssh -i /path/to/key.pem ubuntu@<public-ip>
   ```
5. Install Apache2 on the server by running the commands in [`Scripts/Setup.sh`](scripts/setup.sh).
6. From this project folder on your computer, deploy the site:
   ```bash
   scp -i /path/to/key.pem -r website ubuntu@<public-ip>:~/
   ssh -i /path/to/key.pem ubuntu@<public-ip> "sudo cp -r ~/website/. /var/www/html/"
   ```
7. Open `http://<public-ip>` in a browser.

## Security
- SSH is limited to my IP address.
- The private key is not stored in this repository.
- The site uses HTTP only, so traffic is not encrypted.

## Why EC2?
S3 with CloudFront is usually simpler for a static site. I used EC2 to practise Linux and server administration.

## Screenshots
| Instance | Security group |
|---|---|
| ![Instance](ScreenShots/01-Instance-Running.png) | ![Rules](ScreenShots/02-Security-Groups.png) |

![Apache status](ScreenShots/03-Apache-Web-Server-Running.png)

## Troubleshooting
| Problem | Likely cause | Fix |
|---|---|---|
| SSH times out | Your IP changed or port 22 is not allowed | Update the SSH rule to My IP |
| `UNPROTECTED PRIVATE KEY FILE` | Key permissions are too open | `chmod 400 key.pem` |
| Site does not load | HTTP rule missing or `https://` used | Allow port 80 and use `http://` |
| Apache default page still shows | Site has no `index.html` in `/var/www/html` | Copy the files there |

## Skills Practised
- Launching and terminating an EC2 instance
- Restricting access with security groups
- Connecting to Linux over SSH and copying files with SCP
- Installing and running Apache2

## Future Improvements
- HTTPS with a domain
- Automatic deployment with GitHub Actions
- Infrastructure with Terraform

## Cleanup
Terminate the instance, then check for leftover volumes and Elastic IPs.
