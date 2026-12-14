# Soumya Balamaala — API documentation

The APIs your website or app calls to show content from the DMV Console and send data back to it. Covers the modules enabled for Soumya Balamaala.

22 endpoints in 12 sections. Generated 2026-12-07 from the DMV Console API catalogue.

## Getting started

- **Base URL:** `https://console.devmarvibe.com/api` — every path below is relative to it.
- **Account code (accode):** `SOU` identifies your account on open endpoints.
- **Access:**
  - *Open* — no login; call it straight from your site.
  - *Customer token* — store / customer calls: send `Authorization: Bearer <accessToken>` from the customer's Register / Sign in response. Valid 30 days; a 401 means sign in again.
  - *Token in request* — a token from an earlier response (reschedule, tracking) is the credential.
- **CORS:** every endpoint accepts calls from any website. Never put a console (staff) login token in a website.
- **Response format** — every response is the same envelope; `respcode` matches the HTTP status:

```json
{ "success": true, "respcode": 200, "respdesc": "Message you can show", "data": { } }
```

- **Format:** requests and responses are plain JSON over HTTPS. No payload encryption and no API key are needed; the account is chosen by `accode` or your public hostname.
  On a validation error (400), `data` lists the problems per field. IDs are strings; amounts are in rupees unless a currency is given; dates are ISO 8601 UTC.

## Contents

- [Site profile & shared](#site-profile-shared) (4)
- [Projects](#projects) (1)
- [Case Studies](#case-studies) (1)
- [Page banners](#page-banners) (1)
- [Skills](#skills) (1)
- [My Journey](#my-journey) (1)
- [Resume](#resume) (6)
- [Contact form](#contact-form) (1)
- [Testimonials](#testimonials) (2)
- [Visitor analytics](#visitor-analytics) (2)
- [Policies](#policies) (1)
- [Security reports](#security-reports) (1)

---

## Site profile & shared

Your name, logo and social links for your site header, plus helpers any module can use.

### Site profile

`GET /tenants/{accode}/config`

Your public profile from Settings — name, logo, professional picture, social links, Portfolio Details (`settings.portfolio`: name, designation, what you do, stats, a two-paragraph About), support email, timezone and contact-form fields — plus flags: every switch set for your account (company type, modules on/off, customer accounts, delivery partner, online payments, whether email is set up, demo dates). Use the flags to show only what your business offers.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/tenants/SOU/config`

**Path parameters**

| Name | Type | Required | Description |
|---|---|---|---|
| `accode` | string | Yes | Your account code. |

**Example — cURL**

```bash
curl -X GET "https://console.devmarvibe.com/api/tenants/SOU/config"
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/tenants/SOU/config', {
  method: 'GET',
});
const { success, respdesc, data } = await res.json();
```

**Response** (200)

```json
{
  "success": true,
  "respcode": 200,
  "respdesc": "…",
  "data": {
    "accode": "SOU",
    "settings": {
      "name": "Your Business",
      "logo": "/api/files/F-001",
      "supportEmail": "hello@yourbusiness.com",
      "timezone": "Asia/Kolkata",
      "socialLinks": [
        {
          "platform": "instagram",
          "url": "https://instagram.com/yourbusiness"
        }
      ],
      "contactFormFields": [],
      "portfolio": {
        "name": "Your Name",
        "designation": "Senior Frontend Developer",
        "summary": "I build fast, accessible web apps with React and Next.js.",
        "stats": [
          {
            "value": "8+",
            "label": "Years of experience"
          },
          {
            "value": "40+",
            "label": "Projects shipped"
          }
        ],
        "about": "First paragraph.\n\nSecond paragraph."
      }
    },
    "flags": {
      "tenantType": "Company",
      "companyType": "Ecommerce",
      "status": "active",
      "clientsEnabled": false,
      "customerAccountsEnabled": true,
      "deliveryPartnerAvailable": true,
      "showOnLandingPage": false,
      "paymentGateway": "razorpay",
      "onlinePaymentsEnabled": true,
      "emailConfigured": true,
      "isTrial": false,
      "trialEndsAt": null,
      "isDemo": false,
      "demoEndsAt": null,
      "requiresAgreement": false,
      "features": {
        "ecomCatalog": true,
        "ecomOrders": true,
        "ecomCoupons": true,
        "pageBanners": true,
        "blog": false
      }
    }
  }
}
```

**Errors**

- 404 Tenant config not found.

**Notes**

- Image paths like /api/files/… are relative to the API host: prefix them with the base URL.
- settings.portfolio.about holds up to two paragraphs separated by a blank line: split on "

" to render them.

### Countries

`GET /public/countries`

Active countries with ISO codes, dial codes, currency and conversion rate. Use it for country pickers and for `countryIso2` on price endpoints.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/public/countries`

**Example — cURL**

```bash
curl -X GET "https://console.devmarvibe.com/api/public/countries"
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/public/countries', {
  method: 'GET',
});
const { success, respdesc, data } = await res.json();
```

**Response** (200)

```json
{
  "success": true,
  "respcode": 200,
  "respdesc": "…",
  "data": [
    {
      "country": "India",
      "iso2": "IN",
      "iso3": "IND",
      "phonecode": "91",
      "flag": "🇮🇳",
      "currency": "INR",
      "currencyName": "Indian rupee",
      "taxRatePercent": 18,
      "inrConversionRate": 1
    }
  ]
}
```

### Dropdown options

`GET /master-options`

Lists of allowed values used by the forms below (for example testimonial relationship types).

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/master-options?category=testimonials&isActive=true`

**Query parameters**

| Name | Type | Required | Description |
|---|---|---|---|
| `category` | string | No | Option category, e.g. testimonials. |
| `isActive` | boolean | No | true to return only active options. |
| `page` | number | No | Page number, from 1. Omit both page and pageSize to get every record. |
| `pageSize` | number | No | Records per page (default 20). |

**Example — cURL**

```bash
curl -X GET "https://console.devmarvibe.com/api/master-options?category=testimonials&isActive=true"
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/master-options?category=testimonials&isActive=true', {
  method: 'GET',
});
const { success, respdesc, data } = await res.json();
```

**Response** (200)

```json
{
  "success": true,
  "respcode": 200,
  "respdesc": "…",
  "data": {
    "items": [
      {
        "id": "3",
        "category": "testimonials",
        "key": "client",
        "label": "Client",
        "value": "client",
        "subOptions": [],
        "sortOrder": 1,
        "isActive": true
      }
    ],
    "page": 1,
    "pageSize": 20,
    "total": 1
  }
}
```

### Upload an image

`POST /public/upload/image`

Uploads an image (for example a testimonial author photo) and returns its URL to send in another call.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/public/upload/image`
- **Body:** multipart/form-data

**Body fields**

| Name | Type | Required | Description |
|---|---|---|---|
| `accode` | string | Yes | Your account code. |
| `file` | file | Yes | JPG, PNG, WebP, GIF or SVG, up to 2 MB. |
| `name` | string | No | Optional file name. |

**Example — cURL**

```bash
curl -X POST "https://console.devmarvibe.com/api/public/upload/image" \
  -F "accode=SOU" \
  -F "file=@photo.jpg"
```

**Example — JavaScript**

```js
const form = new FormData();
form.append("accode", "SOU");
form.append("file", fileInput.files[0]); // photo.jpg

const res = await fetch('https://console.devmarvibe.com/api/public/upload/image', {
  method: 'POST',
  body: form,
});
const { success, respdesc, data } = await res.json();
```

**Response** (201)

```json
{
  "success": true,
  "respcode": 201,
  "respdesc": "…",
  "data": {
    "fileId": "F-123",
    "url": "/api/files/F-123",
    "fileName": "photo.jpg",
    "mimeType": "image/jpeg",
    "size": 48213
  }
}
```

**Errors**

- 400 accode is required. / A file is required.
- 404 Tenant not found.
- 429 Too many uploads. Please try again later.

---

## Projects

Show your projects on your site.

### List projects

`GET /projects`

Your projects, newest first.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/projects?accode=SOU`

**Query parameters**

| Name | Type | Required | Description |
|---|---|---|---|
| `accode` | string | Yes | Your account code. |
| `page` | number | No | Page number, from 1. Omit both page and pageSize to get every record. |
| `pageSize` | number | No | Records per page (default 20). |

**Example — cURL**

```bash
curl -X GET "https://console.devmarvibe.com/api/projects?accode=SOU"
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/projects?accode=SOU', {
  method: 'GET',
});
const { success, respdesc, data } = await res.json();
```

**Response** (200)

```json
{
  "success": true,
  "respcode": 200,
  "respdesc": "…",
  "data": {
    "items": [
      {
        "id": "12",
        "projectName": "Farm Fresh App",
        "tagline": "Groceries in 30 minutes",
        "description": "Mobile ordering for a dairy farm.",
        "skills": [
          "React Native",
          "Node.js"
        ],
        "associatedWith": "Freelance",
        "organizationName": "Rowth Farms",
        "projectUrl": "https://example.com",
        "createdAt": "2026-08-01T10:00:00.000Z"
      }
    ],
    "page": 1,
    "pageSize": 1,
    "total": 1
  }
}
```

---

## Case Studies

Published case studies only; drafts never appear.

### List case studies

`GET /public/case-studies`

Published case studies in your display order.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/public/case-studies?accode=SOU`

**Query parameters**

| Name | Type | Required | Description |
|---|---|---|---|
| `accode` | string | Yes | Your account code. |

**Example — cURL**

```bash
curl -X GET "https://console.devmarvibe.com/api/public/case-studies?accode=SOU"
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/public/case-studies?accode=SOU', {
  method: 'GET',
});
const { success, respdesc, data } = await res.json();
```

**Response** (200)

```json
{
  "success": true,
  "respcode": 200,
  "respdesc": "…",
  "data": [
    {
      "id": "2",
      "title": "Doubling online orders",
      "clientName": "Rowth Farms",
      "industry": "Agriculture",
      "summary": "A storefront and delivery app.",
      "challenge": "…",
      "solution": "…",
      "results": "…",
      "coverImageUrl": "/api/files/F-9",
      "images": [],
      "tags": [
        "ecommerce"
      ],
      "caseStudyUrl": "",
      "displayOrder": 1
    }
  ]
}
```

**Errors**

- 400 accode is required.
- 404 Tenant not found.

---

## Page banners

The banner carousel for each page of your website, managed under Page Banners. Each slide is an image (with alt text and size) and an optional title, subtitle and link. Only active slides are returned, in your order.

### Get a page’s banner carousel

`GET /public/page-banners`

With page: that page’s slides (slides is [] when it has none, so you can hide the carousel). Without page: every page’s carousel as a list.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/public/page-banners?accode=SOU&page=Home`

**Query parameters**

| Name | Type | Required | Description |
|---|---|---|---|
| `accode` | string | Yes | Your account code. |
| `page` | string | No | Page name as entered in the console, e.g. Home or About Us (capitals and spaces don’t matter: about-us works too). |

**Example — cURL**

```bash
curl -X GET "https://console.devmarvibe.com/api/public/page-banners?accode=SOU&page=Home"
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/public/page-banners?accode=SOU&page=Home', {
  method: 'GET',
});
const { success, respdesc, data } = await res.json();
```

**Response** (200)

```json
{
  "success": true,
  "respcode": 200,
  "respdesc": "…",
  "data": {
    "page": "Home",
    "pageKey": "home",
    "slides": [
      {
        "image": {
          "src": "https://console.devmarvibe.com/api/files/F-21",
          "alt": "Houseboats on Dal Lake at sunrise",
          "width": 1920,
          "height": 720
        },
        "title": "Kashmir this winter",
        "subtitle": "5 days from ₹7,000",
        "linkUrl": "/destinations/jammu-kashmir"
      },
      {
        "image": {
          "src": "https://images.pexels.com/photos/…/kerala.jpeg",
          "alt": "Kerala backwaters",
          "width": 1920,
          "height": 720
        }
      }
    ]
  }
}
```

**Errors**

- 400 accode is required.
- 404 Tenant not found.

---

## Skills

Your skills, grouped by category.

### List skills

`GET /skills`

Skill categories with their skills.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/skills?accode=SOU`

**Query parameters**

| Name | Type | Required | Description |
|---|---|---|---|
| `accode` | string | Yes | Your account code. |
| `q` | string | No | Search text. |
| `page` | number | No | Page number, from 1. Omit both page and pageSize to get every record. |
| `pageSize` | number | No | Records per page (default 20). |

**Example — cURL**

```bash
curl -X GET "https://console.devmarvibe.com/api/skills?accode=SOU"
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/skills?accode=SOU', {
  method: 'GET',
});
const { success, respdesc, data } = await res.json();
```

**Response** (200)

```json
{
  "success": true,
  "respcode": 200,
  "respdesc": "…",
  "data": {
    "items": [
      {
        "id": "7",
        "skillsCategory": "Frontend",
        "skills": [
          "React",
          "Next.js",
          "Tailwind CSS"
        ]
      }
    ],
    "page": 1,
    "pageSize": 1,
    "total": 1
  }
}
```

---

## My Journey

Your experience and education timeline.

### List journey entries

`GET /journeys`

Experience and education entries.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/journeys?accode=SOU&type=experience`

**Query parameters**

| Name | Type | Required | Description |
|---|---|---|---|
| `accode` | string | Yes | Your account code. |
| `type` | string | No | experience or education. Omit for both. |
| `page` | number | No | Page number, from 1. Omit both page and pageSize to get every record. |
| `pageSize` | number | No | Records per page (default 20). |

**Example — cURL**

```bash
curl -X GET "https://console.devmarvibe.com/api/journeys?accode=SOU&type=experience"
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/journeys?accode=SOU&type=experience', {
  method: 'GET',
});
const { success, respdesc, data } = await res.json();
```

**Response** (200)

```json
{
  "success": true,
  "respcode": 200,
  "respdesc": "…",
  "data": {
    "items": [
      {
        "id": "5",
        "type": "experience",
        "role": "Senior Developer",
        "companyName": "Tech Corp",
        "durationFrom": "2020-01",
        "durationTo": "2024-06",
        "current": false,
        "location": "Hyderabad",
        "mode": "remote",
        "description": [
          "Led the frontend team"
        ],
        "skills": [
          "React",
          "Node.js"
        ]
      }
    ],
    "page": 1,
    "pageSize": 1,
    "total": 1
  }
}
```

---

## Resume

Share your resumes (primary, country and role versions, up to your account’s limit, 6 by default) and cover letters (role and country resumes) as web pages and PDFs, or collect resumes from visitors.

### Get my primary resume

`GET /public/resume`

Your published primary resume and the published country resumes. Role resumes are private and never listed. The tenant is chosen from the Host header (your public hostname); the response is cached and supports ETag / If-None-Match.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/public/resume?summary=true`

**Query parameters**

| Name | Type | Required | Description |
|---|---|---|---|
| `country` | string | No | Two-letter country code; returns only that country resume. |
| `summary` | boolean | No | true returns the primary resume plus a short list of country resumes (countryCode, label, slug, url). |

**Example — cURL**

```bash
curl -X GET "https://console.devmarvibe.com/api/public/resume?summary=true"
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/public/resume?summary=true', {
  method: 'GET',
});
const { success, respdesc, data } = await res.json();
```

**Response** (200)

```json
{
  "success": true,
  "respcode": 200,
  "respdesc": "…",
  "data": {
    "version": 1,
    "primary": {
      "type": "primary",
      "label": "General",
      "slug": "resume",
      "basicInfo": {
        "fullName": "Jane Doe",
        "location": "Dubai, UAE",
        "layout": {
          "align": "center",
          "photo": "top",
          "columns": 2
        },
        "fieldOrder": [
          "email",
          "phone",
          "location"
        ]
      },
      "sections": []
    },
    "countries": [
      {
        "countryCode": "AE",
        "label": "UAE",
        "slug": "uae",
        "url": "https://example.com/resume-uae"
      }
    ]
  }
}
```

**Errors**

- 404 Resume not found or not published.
- 429 Too many requests.

**Notes**

- Respects every display switch: hidden or deleted fields, sections and entry parameters are removed from the response.
- basicInfo.customFields: extra header details the owner added, as { id, label, value } — show them after the other details as "label: value".
- Every section carries content.layout { align (left | center | right) for its heading and content, dates (right = beside the title, below = own line under the organization), showDuration (true adds "(3 Years 3 Months)" after the dates; false by default), columns (1 | 2 | 3: lay the items, entries or text out in that many columns; 1 by default — use one column on phones) }. dates and showDuration apply to timeline and education sections. Always present.
- basicInfo.layout: the header layout the owner chose — align (left | center | right) for the name, headline and detail lines; photo (left | right | top, where top puts the photo above the name); columns (1 | 2 | 3) detail lines per row. Always present; defaults are left, right and 2.
- basicInfo.fieldOrder: the order of the header detail lines, as keys (phone, email, portfolio, linkedin, github, location, nationality, visaStatus, noticePeriod, currentCtc, expectedCtc, custom-{id}). Lines not listed keep their default place, after the listed ones. location is shown with a map-pin icon and its value only.
- Section types: richText { html }, bulletList { items }, keyValue { entries: { key, value } }, timeline { entries: { title, organization, location, mode, employmentType, startDate, endDate, current, link, description } } and education { entries: { degree, fieldOfStudy, institution, board, location, startDate, endDate (YYYY-MM), current (still studying), grade, description (html) } }. Render education as "degree, fieldOfStudy" with "institution | board | location" under it, the dates on the right and the grade below.
- Errors are { "error": "..." }.

### Resumes for the Download Resume section

`GET /public/resume/downloads`

A short list for your portfolio's "Download Resume" section: the primary resume and the published country resumes shown on the portfolio, each with its page URL, PDF download URL and (country resumes) cover letter download URL. Role resumes are never listed; fetch one by its private link with Get one resume. Tenant from the Host header; cached with ETag.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/public/resume/downloads`

**Example — cURL**

```bash
curl -X GET "https://console.devmarvibe.com/api/public/resume/downloads"
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/public/resume/downloads', {
  method: 'GET',
});
const { success, respdesc, data } = await res.json();
```

**Response** (200)

```json
{
  "success": true,
  "respcode": 200,
  "respdesc": "…",
  "data": {
    "version": "v1",
    "resumes": [
      {
        "type": "primary",
        "label": "General",
        "countryCode": null,
        "slug": "resume",
        "url": "https://example.com/resume",
        "downloadUrl": "https://example.com/resume/download",
        "coverLetterDownloadUrl": null
      },
      {
        "type": "country",
        "label": "UAE",
        "countryCode": "AE",
        "slug": "uae",
        "url": "https://example.com/resume-uae",
        "downloadUrl": "https://example.com/resume-uae/download",
        "coverLetterDownloadUrl": "https://example.com/resume-uae/cover-letter/download"
      }
    ]
  }
}
```

**Errors**

- 404 No published primary resume.
- 429 Too many requests.

**Notes**

- Show one download button per item: label (with the country flag for countryCode), downloadUrl for the resume PDF and, when not null, coverLetterDownloadUrl for its cover letter.
- The primary resume is always first. A country resume appears only when it is published and "Show in portfolio country list" is on.
- Role resumes stay private: they are opened only through the link (with token) the owner shares.

### Get one resume

`GET /public/resume/{slug}`

A published country resume by slug, or a role resume by slug (with its token when link tokens are on). Role responses are never cached and carry roleName (the position name). Role and country responses carry an optional coverLetter; for a country resume, coverLetter.roleName is the position the candidate applies for in that country.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/public/resume/{slug}`

**Query parameters**

| Name | Type | Required | Description |
|---|---|---|---|
| `summary` | boolean | No | Role and country resumes: coverLetter is trimmed to { subject, downloadUrl }. Without it the full letter (including the sanitized HTML body) is returned. |

**Example — cURL**

```bash
curl -X GET "https://console.devmarvibe.com/api/public/resume/{slug}"
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/public/resume/{slug}', {
  method: 'GET',
});
const { success, respdesc, data } = await res.json();
```

**Response** (200)

```json
{
  "success": true,
  "respcode": 200,
  "respdesc": "…",
  "data": {
    "version": 1,
    "resume": {
      "type": "role",
      "roleName": "React Developer",
      "slug": "react-developer-k3x9",
      "sections": [],
      "coverLetter": {
        "roleName": "React Developer",
        "companyName": "Acme",
        "companyPerson": "Ms. Rao",
        "candidateName": "Jane Doe",
        "candidateEmail": "jane@example.com",
        "candidatePhone": "+91 9876543210",
        "candidateTitle": "Senior Frontend Engineer",
        "candidateLocation": "Hyderabad, India",
        "headerNote": "Open to Relocation to UAE",
        "closing": "Kind regards,",
        "keySkills": [
          "React",
          "TypeScript",
          "Node.js"
        ],
        "subject": "Application for React Developer",
        "jobFoundIn": "linkedin",
        "body": "<p>I am writing to apply…</p><p>Thank you for your time.</p>",
        "layout": {
          "headerAlign": "left",
          "align": "left",
          "hidden": [],
          "order": [
            "header",
            "date",
            "recipient",
            "subject",
            "greeting",
            "body",
            "skills",
            "signature"
          ]
        },
        "downloadUrl": "https://example.com/resume-react-developer-k3x9/cover-letter/download"
      }
    }
  }
}
```

**Errors**

- 404 Resume not found, not published or the link expired.

**Notes**

- coverLetter is null or absent when there is no published cover letter; hide the Cover Letter tab and button then.
- Cover letters exist on role and country resumes. The primary resume never includes coverLetter.
- The body is already sanitized HTML (p, ul, ol, li, strong, em; no links); render it as is.
- coverLetter.layout: headerAlign (left | center | right) for the name and contact line, align for the rest of the letter, and order: the blocks top to bottom (header, date, recipient, subject, greeting, body, skills, signature) as the owner dragged them. Always present and complete. layout.hidden lists blocks the owner switched off; leave them out.
- Every field may be empty: skip blank lines (no name, company, subject or body line when it is empty). Render the letter as: name in capitals, candidateTitle, candidateLocation, phone | email, headerNote; "Date:"; "To," then companyName then companyPerson ("Hiring Manager" when blank); bold "Subject:"; greeting; body; closing (default "Kind regards,"); name in bold.
- Body paragraphs are separate <p> elements: give them space between (about one line).

### Download a cover letter as PDF

`GET /public/resume/{slug}/cover-letter/download`

The published cover letter of a role or country resume as a PDF: the one-page A4 PDF generated from the letter, or the PDF the owner uploaded instead. Counted as a cover letter download with the visitor location. The letter also has its own web page at /resume-{slug}/cover-letter.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/public/resume/{slug}/cover-letter/download`

**Example — cURL**

```bash
curl -X GET "https://console.devmarvibe.com/api/public/resume/{slug}/cover-letter/download"
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/public/resume/{slug}/cover-letter/download', {
  method: 'GET',
});
const { success, respdesc, data } = await res.json();
```

**Response** (200)

```json
{
  "success": true,
  "respcode": 200,
  "respdesc": "…",
  "data": null
}
```

**Errors**

- 404 The primary resume, no published cover letter, or the link expired.
- 429 Too many requests.

**Notes**

- Named {FullName}_CoverLetter_{Role}.pdf.
- Limited to 10 downloads per minute per visitor.

### Download a resume as PDF

`GET /public/resume/{slug}/download`

An A4 PDF of at most 2 pages generated from the resume, or the PDF the owner uploaded instead. Use /public/resume/download for the primary resume. Each download is counted with the visitor location.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/public/resume/{slug}/download`

**Example — cURL**

```bash
curl -X GET "https://console.devmarvibe.com/api/public/resume/{slug}/download"
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/public/resume/{slug}/download', {
  method: 'GET',
});
const { success, respdesc, data } = await res.json();
```

**Response** (200)

```json
{
  "success": true,
  "respcode": 200,
  "respdesc": "…",
  "data": null
}
```

**Errors**

- 404 Resume not found.
- 429 Too many requests.

**Notes**

- The file is named {FullName}_Resume_{COUNTRY|Role|General}.pdf.
- Limited to 10 downloads per minute per visitor.

### Record a page view

`POST /public/resume-events`

Records a page view of a resume or of a role resume’s cover letter. The public pages send it once per session per document; an external site must do the same when it shows the resume or the cover letter, because pages are cached and views cannot be counted server side. Downloads are not sent here; they are recorded by the download endpoints themselves.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/public/resume-events`
- **Body:** JSON

**Body fields**

| Name | Type | Required | Description |
|---|---|---|---|
| `segment` | string | Yes | The resume URL segment, e.g. resume, resume-uae or resume-react-developer-k3x9. |
| `target` | string | No | resume (default) or cover_letter. Send cover_letter when the cover letter is shown (its own page, or its tab/pane next to the resume). Ignored unless the role resume has a published cover letter. |

**Example — cURL**

```bash
curl -X POST "https://console.devmarvibe.com/api/public/resume-events" \
  -H "Content-Type: application/json" \
  -d '{
  "segment": "resume-react-developer-k3x9",
  "target": "cover_letter"
}'
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/public/resume-events', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    "segment": "resume-react-developer-k3x9",
    "target": "cover_letter"
  }),
});
const { success, respdesc, data } = await res.json();
```

**Response** (204)

```json
{
  "success": true,
  "respcode": 204,
  "respdesc": "…",
  "data": null
}
```

**Errors**

- 429 Too many requests.

**Notes**

- How it is recorded: a view is stored as a resume_events row (kind view). A download is stored when the PDF is served (kind download), fire and forget, so a slow lookup never delays the file.
- Each row keeps: resume, tenant, IP, browser, OS, city, state, country (from request headers, with an IP lookup as fallback), target (resume or cover_letter) and time.
- Unknown, unpublished or expired segments are ignored silently. Role resume views are counted per link.
- Read them in the Resumes dashboard or with GET /api/resumes/analytics (filter by kind, target and resumeId).

---

## Contact form

Send your website’s contact form to your Contact Us inbox.

### Submit the contact form

`POST /contact`

Creates a contact request and notifies you by email.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/contact`
- **Body:** JSON

**Body fields**

| Name | Type | Required | Description |
|---|---|---|---|
| `accode` | string | Yes | Your account code. |
| `name` | string | Yes | Visitor name. |
| `email` | string | No | Valid email. Send email, mobile or both. |
| `mobile` | string | No | Phone number. Send email, mobile or both. |
| `company` | string | No | Visitor’s company. |
| `services` | string | No | What they’re interested in. |
| `description` | string | No | Their message. |
| `customFieldValues` | object | No | Answers to custom fields, if you add any in Contact Us → Custom Fields. |
| `city` | string | No | Visitor city, from a browser-side IP lookup. |
| `state` | string | No | Visitor state. |
| `country` | string | No | Visitor country, ISO 3166-1 alpha-2 (e.g. IN). |
| `timeZone` | string | No | IANA timezone: Intl.DateTimeFormat().resolvedOptions().timeZone. |

**Example — cURL**

```bash
curl -X POST "https://console.devmarvibe.com/api/contact" \
  -H "Content-Type: application/json" \
  -d '{
  "accode": "SOU",
  "name": "John Doe",
  "email": "john@example.com",
  "mobile": "+91 9876543210",
  "company": "ABC Ltd",
  "services": "Web Development",
  "description": "I need a website for my farm store.",
  "city": "Hyderabad",
  "state": "Telangana",
  "country": "IN",
  "timeZone": "Asia/Kolkata"
}'
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    "accode": "SOU",
    "name": "John Doe",
    "email": "john@example.com",
    "mobile": "+91 9876543210",
    "company": "ABC Ltd",
    "services": "Web Development",
    "description": "I need a website for my farm store.",
    "city": "Hyderabad",
    "state": "Telangana",
    "country": "IN",
    "timeZone": "Asia/Kolkata"
  }),
});
const { success, respdesc, data } = await res.json();
```

**Response** (201)

```json
{
  "success": true,
  "respcode": 201,
  "respdesc": "…",
  "data": {
    "id": "57",
    "trackId": "CR-0057",
    "name": "John Doe",
    "status": "new"
  }
}
```

**Errors**

- 400 Validation failed. (including "Provide at least an email or a mobile number.")
- 404 Tenant not found.

---

## Testimonials

Show approved testimonials and collect new ones from your site.

### List testimonials

`GET /public/testimonials`

Approved and featured testimonials only.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/public/testimonials?accode=SOU`

**Query parameters**

| Name | Type | Required | Description |
|---|---|---|---|
| `accode` | string | Yes | Your account code. |

**Example — cURL**

```bash
curl -X GET "https://console.devmarvibe.com/api/public/testimonials?accode=SOU"
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/public/testimonials?accode=SOU', {
  method: 'GET',
});
const { success, respdesc, data } = await res.json();
```

**Response** (200)

```json
{
  "success": true,
  "respcode": 200,
  "respdesc": "…",
  "data": [
    {
      "id": "9",
      "testimonialType": "testimonial",
      "authorName": "Priya Sharma",
      "authorTitle": "Owner",
      "authorCompany": "Sharma Stores",
      "authorAvatarUrl": "/api/files/F-3",
      "headline": "Fast and reliable",
      "content": "Our orders doubled in two months.",
      "status": "featured",
      "displayOrder": 1
    }
  ]
}
```

**Errors**

- 400 accode is required.
- 404 Tenant not found.

### Submit a testimonial

`POST /public/testimonials`

Saved for your review; it appears in List testimonials only after you approve it in the console.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/public/testimonials`
- **Body:** JSON

**Body fields**

| Name | Type | Required | Description |
|---|---|---|---|
| `accode` | string | Yes | Your account code. |
| `authorName` | string | Yes | Up to 200 characters. |
| `authorType` | string | Yes | Who they are, e.g. client (see Dropdown options). |
| `content` | string | Yes | The testimonial, up to 500 characters. |
| `consentToPublish` | boolean | Yes | Must be true. |
| `testimonialType` | string | No | testimonial (default) or recommendation. |
| `subjectType` | string | No | What it’s about, e.g. service. Required unless testimonialType is recommendation. |
| `subjectLabel` | string | No | Name of the service/product, up to 200. |
| `headline` | string | No | Up to 200. |
| `authorTitle` | string | No | Up to 200. |
| `authorCompany` | string | No | Up to 200. |
| `authorEmail` | string | No | Valid email. |
| `authorLinkedInUrl` | string | No | Full URL. |
| `authorAvatarUrl` | string | No | url from Upload an image. |
| `relationshipType` | string | No | Up to 50. |
| `relationshipNote` | string | No | Up to 2000. |

**Example — cURL**

```bash
curl -X POST "https://console.devmarvibe.com/api/public/testimonials" \
  -H "Content-Type: application/json" \
  -d '{
  "accode": "SOU",
  "authorName": "Priya Sharma",
  "authorType": "client",
  "subjectType": "service",
  "subjectLabel": "Website",
  "headline": "Fast and reliable",
  "content": "Our orders doubled in two months.",
  "authorCompany": "Sharma Stores",
  "consentToPublish": true
}'
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/public/testimonials', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    "accode": "SOU",
    "authorName": "Priya Sharma",
    "authorType": "client",
    "subjectType": "service",
    "subjectLabel": "Website",
    "headline": "Fast and reliable",
    "content": "Our orders doubled in two months.",
    "authorCompany": "Sharma Stores",
    "consentToPublish": true
  }),
});
const { success, respdesc, data } = await res.json();
```

**Response** (201)

```json
{
  "success": true,
  "respcode": 201,
  "respdesc": "…",
  "data": {
    "trackId": "TS-0009"
  }
}
```

**Errors**

- 400 Validation failed.
- 404 Tenant not found.

---

## Visitor analytics

Count visits to your site in your Analytics dashboard.

### Record a visit

`POST /visitors/post`

Call once per page view.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/visitors/post`
- **Body:** JSON

**Body fields**

| Name | Type | Required | Description |
|---|---|---|---|
| `accode` | string | Yes | Your account code. |
| `page` | string | No | Page name, up to 255, e.g. home. |
| `url` | string | No | Full page URL, up to 500. |
| `deviceType` | string | No | desktop, mobile or tablet. |
| `city` | string | No | Visitor city, from a browser-side IP lookup. |
| `state` | string | No | Visitor state. |
| `country` | string | No | Visitor country, ISO 3166-1 alpha-2 (e.g. IN). |
| `timeZone` | string | No | IANA timezone: Intl.DateTimeFormat().resolvedOptions().timeZone. |

**Example — cURL**

```bash
curl -X POST "https://console.devmarvibe.com/api/visitors/post" \
  -H "Content-Type: application/json" \
  -d '{
  "accode": "SOU",
  "page": "home",
  "url": "https://yourbusiness.com/",
  "deviceType": "desktop",
  "city": "Hyderabad",
  "state": "Telangana",
  "country": "IN",
  "timeZone": "Asia/Kolkata"
}'
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/visitors/post', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    "accode": "SOU",
    "page": "home",
    "url": "https://yourbusiness.com/",
    "deviceType": "desktop",
    "city": "Hyderabad",
    "state": "Telangana",
    "country": "IN",
    "timeZone": "Asia/Kolkata"
  }),
});
const { success, respdesc, data } = await res.json();
```

**Response** (201)

```json
{
  "success": true,
  "respcode": 201,
  "respdesc": "…",
  "data": {
    "id": "1024",
    "accode": "SOU",
    "page": "home",
    "pages": [
      "home",
      "services"
    ],
    "visitDate": "2026-10-02"
  }
}
```

**Errors**

- 400 Validation failed.

**Notes**

- Page views from the same visitor (IP) on the same day are combined into one entry listing every page they opened: the first returns 201, later ones 200 "Visit updated." with the full pages list.

### Visit count

`GET /visitors/count`

Total visits (one per visitor per day), for a "visitors" counter on your site.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/visitors/count?accode=SOU`

**Query parameters**

| Name | Type | Required | Description |
|---|---|---|---|
| `accode` | string | Yes | Your account code. |
| `page` | string | No | Count only the visits that opened this page. |

**Example — cURL**

```bash
curl -X GET "https://console.devmarvibe.com/api/visitors/count?accode=SOU"
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/visitors/count?accode=SOU', {
  method: 'GET',
});
const { success, respdesc, data } = await res.json();
```

**Response** (200)

```json
{
  "success": true,
  "respcode": 200,
  "respdesc": "…",
  "data": {
    "accode": "SOU",
    "page": null,
    "total": 1532
  }
}
```

---

## Policies

Your Privacy Policy, Terms and Conditions and Payment Policy, written under Policies. Only published policies are returned. Each comes three ways: sections (points under headings, to show as bullet lists), html (ready to render; any HTML typed into the policy is escaped, so it is safe to insert) and content (the Markdown).

### Get a policy

`GET /public/policies`

With type: that one policy. Without type: every published policy as a list (in the order privacy, terms, payment), e.g. to build footer links.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/public/policies?accode=SOU&type=privacy`

**Query parameters**

| Name | Type | Required | Description |
|---|---|---|---|
| `accode` | string | Yes | Your account code. |
| `type` | string | No | privacy, terms or payment. Also accepted: privacy-policy, terms-and-conditions, tnc, refund-policy, cancellation-policy. |

**Example — cURL**

```bash
curl -X GET "https://console.devmarvibe.com/api/public/policies?accode=SOU&type=privacy"
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/public/policies?accode=SOU&type=privacy', {
  method: 'GET',
});
const { success, respdesc, data } = await res.json();
```

**Response** (200)

```json
{
  "success": true,
  "respcode": 200,
  "respdesc": "…",
  "data": {
    "policyType": "privacy",
    "title": "Privacy Policy",
    "content": "# Privacy Policy\n\nThis policy explains how Your Business collects…\n\n## Information we collect\n- **Details you give us:** your name, email…",
    "html": "<h2>Privacy Policy</h2>\n<p>This policy explains how Your Business collects…</p>\n<h3>Information we collect</h3>\n<ul><li><strong>Details you give us:</strong> your name, email…</li></ul>",
    "sections": [
      {
        "heading": "About this policy",
        "points": [
          "This policy explains how Your Business collects, uses and protects your personal information."
        ]
      },
      {
        "heading": "Information we collect",
        "points": [
          "Details you give us: your name, email address, phone number and delivery or billing address.",
          "Card and bank details are handled by our payment provider; we do not store them."
        ]
      }
    ],
    "effectiveDate": "2026-12-01",
    "version": 2,
    "updatedAt": "2026-11-26T10:00:00.000Z"
  }
}
```

**Errors**

- 400 accode is required.
- 400 Unknown policy type.
- 404 Tenant not found.
- 404 <Policy> is not published.

**Notes**

- To show the policy as pointers: for each item in sections, show heading, then points as a bullet list. Points are plain text.
- Headings in html start at h2 (a # heading becomes h2), so your page title can stay the h1.
- version goes up each time you publish new wording; show effectiveDate as "Last updated".

---

## Security reports

Let researchers report security issues in your site (for a /security page).

### Submit a report

`POST /vulnerability-reports`

Creates a report in Vulnerability Reports and notifies you.

- **Access:** Open — no login
- **Example URL:** `https://console.devmarvibe.com/api/vulnerability-reports`
- **Body:** JSON

**Body fields**

| Name | Type | Required | Description |
|---|---|---|---|
| `accode` | string | Yes | Your account code. |
| `title` | string | Yes | Short summary. |
| `description` | string | Yes | Details of the issue. |
| `severity` | string | No | low, medium, high or critical. |
| `vulnerabilityType` | string | No | e.g. XSS. |
| `affectedUrl` | string | No | Up to 1000. |
| `stepsToReproduce` | string | No |  |
| `impact` | string | No |  |
| `reporterName` | string | No |  |
| `reporterEmail` | string | No | Valid email. |
| `city` | string | No | Visitor city, from a browser-side IP lookup. |
| `state` | string | No | Visitor state. |
| `country` | string | No | Visitor country, ISO 3166-1 alpha-2 (e.g. IN). |
| `timeZone` | string | No | IANA timezone: Intl.DateTimeFormat().resolvedOptions().timeZone. |

**Example — cURL**

```bash
curl -X POST "https://console.devmarvibe.com/api/vulnerability-reports" \
  -H "Content-Type: application/json" \
  -d '{
  "accode": "SOU",
  "title": "Reflected XSS on search",
  "severity": "high",
  "vulnerabilityType": "XSS",
  "affectedUrl": "https://yourbusiness.com/search?q=",
  "description": "The q parameter is echoed without escaping.",
  "stepsToReproduce": "Open /search?q=<script>alert(1)</script>",
  "reporterName": "A. Researcher",
  "reporterEmail": "researcher@example.com"
}'
```

**Example — JavaScript**

```js
const res = await fetch('https://console.devmarvibe.com/api/vulnerability-reports', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    "accode": "SOU",
    "title": "Reflected XSS on search",
    "severity": "high",
    "vulnerabilityType": "XSS",
    "affectedUrl": "https://yourbusiness.com/search?q=",
    "description": "The q parameter is echoed without escaping.",
    "stepsToReproduce": "Open /search?q=<script>alert(1)</script>",
    "reporterName": "A. Researcher",
    "reporterEmail": "researcher@example.com"
  }),
});
const { success, respdesc, data } = await res.json();
```

**Response** (201)

```json
{
  "success": true,
  "respcode": 201,
  "respdesc": "…",
  "data": {
    "id": "14",
    "title": "Reflected XSS on search",
    "severity": "high",
    "status": "new"
  }
}
```

**Errors**

- 400 Validation failed.
- 404 Tenant not found.
