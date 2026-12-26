# 03 — Apache2 Configuration

## Role of Apache2

Apache HTTP Server accepts HTTP requests and serves website resources. In this project, the website files are stored in `/var/www/html`, Apache's default document root on Ubuntu.

## Service verification

```bash
sudo systemctl status apache2
sudo systemctl is-enabled apache2
sudo systemctl is-active apache2
```

Expected service state during operation: `active`. The service was enabled to start automatically at boot.

## Local HTTP verification

```bash
curl -I http://localhost
curl -I http://<VM_PRIVATE_IP>
```

A successful homepage response is normally `HTTP/1.1 200 OK`.

## Port verification

```bash
sudo ss -tlnp | grep ':80'
```

This checks which process is listening on TCP port 80. Apache should listen on an address that permits the intended local forwarding configuration, not only on loopback if the deployment requires another interface.

## Website deployment

The custom homepage is stored as:

```text
/var/www/html/index.html
```

The repository copy is stored at `website/index.html`. To deploy a changed version, copy it to the Ubuntu document root, for example:

```bash
sudo cp index.html /var/www/html/index.html
```

Run that command from the directory containing the updated file, or provide its full path.

## Configuration validation

```bash
sudo apachectl configtest
```

Expected output:

```text
Syntax OK
```

After configuration changes:

```bash
sudo systemctl restart apache2
sudo systemctl status apache2
```

## Basic hardening used in the project

The implementation configured the following directives in Apache's security configuration:

```apache
ServerTokens Prod
ServerSignature Off
```

It also enabled the headers module and created a separate configuration with these response headers:

```apache
<IfModule mod_headers.c>
    Header always set X-Content-Type-Options "nosniff"
    Header always set X-Frame-Options "SAMEORIGIN"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
    Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
</IfModule>
```

The configuration was enabled with:

```bash
sudo a2enmod headers
sudo a2enconf project-security
sudo apachectl configtest
sudo systemctl restart apache2
```

Verify actual response headers rather than assuming that configuration changes took effect:

```bash
curl -I http://localhost
```

## Directory listing test

A temporary empty directory without an index file was created under the document root to test whether Apache would expose a directory index. A `403 Forbidden` response is consistent with directory indexing being disabled or access being denied. A `404 Not Found` response only means the requested resource was not found; it does not prove directory listing is disabled.

Remove the temporary directory after testing:

```bash
sudo rmdir /var/www/html/test-directory
```

Never store credentials, tokens, private keys, backups, or private documents under the public document root.
