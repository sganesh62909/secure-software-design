# Project 3: Securing an Online Payment System

MSCS-535-B01 Secure Software Development, University of the Cumberlands. Sanjana Ganesh.

Language-independent pseudocode showing defenses against SQL injection and cross-site scripting (XSS) in an online payment system. The files are conceptual and are not an executable application.

| File | Purpose |
|---|---|
| `1_vulnerable_get_transaction.txt` | Transaction lookup vulnerable to SQL injection (string concatenation) |
| `2_secure_get_transaction.txt` | Secure lookup: authentication, UUID validation, prepared statement, ownership check |
| `3_vulnerable_display_description.txt` | Payment description displayed without encoding (stored XSS) |
| `4_secure_save_description.txt` | Secure save: CSRF check, validation, parameterized UPDATE |
| `5_secure_display_description.txt` | Secure display: HTML output encoding, CSP and nosniff headers |
| `6_secure_process_payment.txt` | Complete payment flow combining both defenses |
