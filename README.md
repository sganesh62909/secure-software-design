# Project 2: JavaScript Code Injection, Dynamic Evaluation, and Mitigation

MSCS-535-B01 Secure Software Development, University of the Cumberlands. Sanjana Ganesh.

| File | Purpose |
|---|---|
| `vulnerable-xss.html` | Part 1: feedback page that writes user input with `innerHTML` (XSS) |
| `vulnerable-eval.html` | Part 2: calculator that runs user input with `eval()` |
| `secure-demo.html` | Part 3: fixed page with a Content Security Policy |
| `secure-demo.js` | Part 3: `textContent` output and a fixed table of operations instead of `eval()` |

## Running

Open the two vulnerable pages directly in a browser. Serve the secure page from a local server so the CSP and external script load correctly:

```
python -m http.server 8000
```

Then open http://localhost:8000/secure-demo.html.

The vulnerable pages are intentionally insecure and are for local demonstration only.
