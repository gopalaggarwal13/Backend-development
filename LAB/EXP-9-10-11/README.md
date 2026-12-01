---
title: "Experiments 9, 10 and 11 — AJAX, XML, JSON and jQuery"
layout: default
---

# Experiments 9–11 — Student Directory

**Course:** Backend Development Lab · CSFS3008P  
**Course Outcome Mapped:** CO2 — Create and build web pages and applications  
**Student:** Gopal Aggarwal · B.Tech CSE · SAP ID 590018885 · UPES Dehradun  
**Date:** 1 December 2026

**Page:** [`index.html`](./index.html) · **Stylesheet:** [`style.css`](./style.css) · **Application logic:** [`app.js`](./app.js) · **Local server:** [`server.py`](./server.py)

---

## 1. Aim

To build a student directory that retrieves JSON and XML asynchronously, compares native Fetch with jQuery AJAX, and updates the page without a full reload.

## 2. Objectives

1. Retrieve student records in JSON and XML over HTTP.
2. Check the HTTP status before processing a Fetch response.
3. Parse XML with `DOMParser` and display both formats in the same table.
4. Request JSON with `$.ajax()` and compare it with native Fetch.
5. Filter loaded records by name or course using native JavaScript or jQuery.
6. Retrieve a separate course dataset and call a local Python API.
7. Observe response status, payload, and timing in the browser's Network tab.

---

## 3. Tools and environment

| Item | Detail |
|---|---|
| Editor | Visual Studio Code |
| Browser | A modern browser with Fetch and developer tools |
| Languages and formats | HTML5, CSS3, JavaScript, Python, JSON and XML |
| Client library | jQuery 3.7.1 from its CDN |
| Student data | [`students.json`](./students.json) and [`students.xml`](./students.xml) |
| Course data | [`courses.json`](./courses.json) |
| Local server | Python 3 and its standard-library `http.server` |

From the `EXP-9-10-11` folder, start the server.

```bash
python3 server.py
```

Open `http://127.0.0.1:5500` in a browser. Use the lab server to try every request, including **Python API**. A static HTTP server such as Live Server can serve the page and data files. The jQuery controls need access to the CDN.

---

## 4. Theory

### 4.1 AJAX and Fetch

An asynchronous HTTP request lets the browser retrieve data while the page stays open. Fetch returns a promise for a response. A server can return an HTTP error with a response body, so the code checks `response.ok` before reading the body.

### 4.2 JSON and XML

JSON represents the directory as an object containing a `students` array. XML represents the same records as nested elements. Each XML `student` has an `id` attribute and child elements for the remaining fields. The browser reads JSON with `response.json()` and parses XML with `DOMParser`.

### 4.3 jQuery requests and filtering

`$.ajax()` sends the JSON request and runs the appropriate success or error callback. The filter demo uses `$.grep()` on the student array already in memory. Native filtering uses `Array.prototype.filter()` with the same matching rules.

### 4.4 Static files and the local API

The JSON and XML buttons request files directly. The Python API button requests `GET /api/students`. The Python handler responds with the contents of `students.json` and the `application/json` content type, so the client can use the same JSON parsing and rendering code.

---

## 5. Implementation

### 5.1 Data and layout

The student table displays ID, name, course, email and semester. Request controls, filters and the results table sit in one directory panel. The course list has its own panel and status message. On narrow screens the controls stack and the table can scroll horizontally.

### 5.2 Request and render flow

Fetch checks the HTTP status, then parses JSON or normalizes the XML elements into student records. jQuery sends a separate JSON request when the user selects its button. Only the latest student request can replace the results. The renderer assigns field values with `textContent`, and live status messages announce loading, errors and result counts.

### 5.3 Local search and course filters

The name field applies a case-insensitive substring match as the user types. The two filter buttons apply the name and course criteria using their respective implementations. Filtering uses the last loaded records and sends no request.

### 5.4 Practice tasks and AI-assisted review

The practice tasks cover adding email and semester fields, comparing native and jQuery filtering, loading the five-course list, and serving a local API. The review suggested checking `response.ok`, rendering with `textContent`, and giving Fetch and jQuery separate buttons. The missing-file demo, rendering code, and Network tab provide ways to check those changes.

---

## 6. Procedure

1. Start the Python server and open the student directory.
2. Open the Network tab in browser DevTools.
3. Select **JSON · Fetch**, **XML · Fetch**, and **JSON · jQuery** in turn. Compare the network responses and rendered records.
4. Select **Python API** and inspect the request URL and response content type.
5. Search for a name and choose a course. Compare **Filter · JS** and **Filter · jQuery**.
6. Select **Load courses** and inspect the separate JSON response.
7. Select **Test HTTP error** and record the resulting status.

---

## 7. Output and observations

| Operation | Method | Expected output |
|---|---|---|
| JSON · Fetch | Fetch with JSON parsing | Three student records |
| XML · Fetch | Fetch with `DOMParser` | The same three student records |
| JSON · jQuery | `$.ajax()` | The same three student records |
| Python API | Fetch to `/api/students` | Three student records from the local handler |
| Test HTTP error | Fetch to a missing path | HTTP 404 message on the local server |
| Search and course filters | Native JavaScript or jQuery | Matching rows without another request |
| Load courses | Fetch to `courses.json` | Five course names |

### Observations

1. The JSON and XML payloads use different structures but produce the same table columns.
2. An HTTP error can be displayed while keeping previously loaded records visible.
3. Filtering and loading the course list are independent of the student request.
4. Record the actual response status, format and duration in DevTools during the lab.

### Screenshots

Capture the initial directory, JSON Fetch, XML Fetch, jQuery AJAX, filtering, course results, Network tab and HTTP error. Save the images in `screenshots/` and add links here after capture.

---

## 8. Viva questions and answers

**Q1. What does AJAX allow a page to do?**  
Send an HTTP request and update part of the interface while the current page stays open.

**Q2. Why check `response.ok`?**  
Fetch can resolve with a response whose HTTP status signals an error. Checking `response.ok` lets the app handle that status before parsing the body.

**Q3. How does the app turn XML into table rows?**  
It parses the XML, reads each student element and its ID attribute, and maps those values to the fields used by the table renderer.

**Q4. Do the two filters send new requests?**  
Both filters work on the student array already in memory.

**Q5. Which feature requires the Python server?**  
The `/api/students` endpoint, which the **Python API** button calls.

---

## 9. Result

The directory provides separate controls for JSON, XML, jQuery AJAX and the Python API. It renders those responses in the same student table and demonstrates local filtering, a separate course request, and HTTP error feedback.

## 10. Conclusion

A shared data model keeps parsing separate from rendering. The lab shows how several HTTP request methods can update the same interface and how already-loaded data can be filtered locally.

## 11. References

1. MDN Web Docs — [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
2. MDN Web Docs — [`DOMParser.parseFromString()`](https://developer.mozilla.org/en-US/docs/Web/API/DOMParser/parseFromString)
3. jQuery API Documentation — [`jQuery.ajax()`](https://api.jquery.com/jQuery.ajax/)
4. jQuery API Documentation — [`jQuery.grep()`](https://api.jquery.com/jQuery.grep/)
5. Python Documentation — [`http.server`](https://docs.python.org/3/library/http.server.html)

---

[← Back to repository index](../../README.md)
