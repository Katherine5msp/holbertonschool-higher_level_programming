# RESTful API — Task 0: Basics of HTTP / HTTPS

## HTTP vs HTTPS

HTTP (Hypertext Transfer Protocol) is the application-layer protocol browsers and servers use to exchange pages and API data. HTTPS is the same HTTP, carried over TLS (formerly SSL) for encryption and verification.

|  | HTTP | HTTPS |
| --- | --- | --- |
| URL / port | http:// · port 80 | https:// · port 443 |
| On the wire | Plaintext — anyone watching can read passwords, cards & form data | Encrypted with session keys — an interceptor sees only random characters |
| Identity | None — implicit trust, no proof the server is who it claims | SSL certificate + private key prove the server; signed by a Certificate Authority |
| Use it for | Nothing sensitive today | Logins, payments, APIs — the default everywhere |

Encryption stops eavesdropping; the certificate stops impostors. Together they block on-path attacks, DNS hijacking and domain spoofing.

## Request / Response Structure

CLIENT (browser / curl / requests) → PROXIES (cache / gateway) → SERVER (handles and answers)

REQUEST:
GET /posts/1 HTTP/1.1 — method, path, version
Host: jsonplaceholder.typicode.com
Accept: application/json — headers
(blank line, then optional body)

RESPONSE:
HTTP/1.1 200 OK — version, status code, reason
Content-Type: application/json
{ "id": 1, "title": "..." } — body

Stateless, not sessionless: the server keeps no state between requests — cookies (and later, tokens) carry the session. Headers make HTTP extensible: caching, auth, and content type all travel there.

## HTTP Methods

| Method | What it does | Use it when |
| --- | --- | --- |
| GET | Retrieves data, no body, no changes | Fetch a page or GET /posts/1 from an API |
| POST | Sends data, creates something new | Submit a form, create a book / user / post |
| PUT | Replaces a resource completely | Update a whole record you already have |
| PATCH | Updates part of a resource only | Change one field, e.g. only the title |
| DELETE | Removes a resource | Delete a post, book or account |

Create = POST, Read = GET, Update = PUT/PATCH, Delete = DELETE. GET is safe and idempotent; PUT and DELETE are idempotent; POST is not.

## Status Codes: Read the First Digit

| Class | Meaning | Codes to know |
| --- | --- | --- |
| 1xx | Informational — received, keep waiting | 100 Continue |
| 2xx | Success — it worked | 200 OK · 201 Created · 204 No Content |
| 3xx | Redirection — go elsewhere | 301 Moved Permanently · 302 Found · 304 Not Modified |
| 4xx | Client error — the request was wrong | 400 Bad Request · 401 Unauthorized · 403 Forbidden · 404 Not Found |
| 5xx | Server error — the server failed | 500 Internal Server Error · 502 Bad Gateway · 503 Service Unavailable |

401 vs 403: 401 = not authenticated (who are you?). 403 = authenticated, but not allowed.
