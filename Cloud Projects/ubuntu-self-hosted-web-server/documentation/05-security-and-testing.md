# 05 — Security and Testing

## Objective

Verify that the web server is functioning, that the intended response headers are present, that the directory test does not expose a file index, and that the public endpoint is reachable over HTTPS.

## Apache configuration syntax

```bash
sudo apachectl configtest
```

Expected output: `Syntax OK`.

## Service status and boot behaviour

```bash
sudo systemctl is-active apache2
sudo systemctl is-enabled apache2
```

Expected values: `active` and `enabled` respectively.

## HTTP response headers

```bash
curl -I http://localhost
```

Check for the configured headers:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

The exact output may contain additional headers. Confirm the actual response rather than relying only on configuration-file contents.

## Public HTTPS test

```bash
curl -Iv https://<YOUR_NGROK_HOSTNAME>
```

Check that TLS negotiation and certificate verification succeed. Also test the page in a browser from an independent network, such as mobile data with Wi-Fi disabled.

## Directory listing test

A temporary directory with no index file was used as a test target. A `403 Forbidden` response is consistent with directory listing being disabled or access being denied. A `404 Not Found` response is inconclusive because it can mean that the directory does not exist or that the request did not reach the expected origin.

For a definitive configuration check, inspect the effective Apache configuration and confirm that the applicable directory options do not include `Indexes`:

```bash
sudo apachectl -S
sudo grep -R "Options" /etc/apache2/apache2.conf /etc/apache2/conf-enabled /etc/apache2/sites-enabled
```

Apache configuration can be inherited and overridden, so inspect the relevant `<Directory>` block for `/var/www/` and `/var/www/html`. Do not change configuration blindly; validate it with `sudo apachectl configtest` before restarting.

Remove the temporary test directory:

```bash
sudo rmdir /var/www/html/test-directory
```

## Firewall note

During this implementation, `ufw status` reported that UFW was inactive. This means UFW was not enforcing its rules; it does not prove that every other firewall layer is absent. The ngrok tunnel works through an outbound connection and does not require opening an inbound port on the hotspot router.

## Security practices

- Keep the OS and Apache packages updated.
- Do not publish ngrok tokens or private configuration.
- Do not host confidential files in the Apache document root.
- Use least privilege for file permissions.
- Treat the public endpoint as accessible by anyone who obtains its URL unless additional authentication is configured.
- Review access and error logs when investigating unexpected requests.
- Understand that public TLS terminates at ngrok in this setup; the local origin is HTTP.

## Evidence to capture

Add genuine, redacted screenshots to the repository:

1. Apache service status
2. VM network interface (redact unnecessary identifiers)
3. ngrok online status (hide tokens)
4. Custom website loaded through mobile data
5. HTTPS certificate verification
6. Apache response headers and configuration test

Do not fabricate test results or screenshots. If a test was not performed, describe it as pending rather than completed.
