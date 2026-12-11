# Project 4: Secure Online Communication Using TLS

MSCS-535-B01 Secure Software Development, University of the Cumberlands. Sanjana Ganesh.

Language-independent pseudocode for a TLS 1.3 client-server system that protects against man-in-the-middle (MITM) attacks. The files are conceptual and are not an executable application.

| File | Purpose |
|---|---|
| `1_secure_server.txt` | TLS 1.3 server: secure key loading, handshake, authentication, authorization, input validation |
| `2_secure_client.txt` | TLS 1.3 client: trusted CA store, certificate and hostname verification, fail-secure error handling |
| `3_verify_server_identity.txt` | Server identity checks that prevent MITM: certificate path, validity, usage, hostname, revocation, handshake proof |
