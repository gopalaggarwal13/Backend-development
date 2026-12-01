const byId = (id) => document.getElementById(id);
const fields = ["id", "name", "course", "email", "semester"];
const requestStatus = byId("status");
const courseStatus = byId("courseStatus");
const studentTable = byId("studentTable");
const studentResults = byId("studentResults");
const resultsSummary = byId("resultsSummary");

let students = null;
let latestRequest = 0;

function setStatus(element, message, state) {
  element.textContent = message;
  element.dataset.state = state;
}

function displayStudents(records) {
  studentTable.replaceChildren();

  for (const student of records) {
    const row = studentTable.insertRow();
    for (const field of fields) {
      row.insertCell().textContent = student[field] ?? "";
    }
  }

  studentResults.hidden = records.length === 0;
  if (!students) {
    resultsSummary.textContent = "No student records loaded.";
  } else if (!records.length) {
    resultsSummary.textContent = students.length ? "No students match these filters." : "No student records returned.";
  } else {
    resultsSummary.textContent = `Showing ${records.length} of ${students.length} students.`;
  }
}

function matchesFilters(student, name, course) {
  return student.name.toLowerCase().includes(name) && (!course || student.course === course);
}

function filterNative() {
  const name = byId("search").value.toLowerCase();
  const course = byId("course").value;
  displayStudents((students ?? []).filter((student) => matchesFilters(student, name, course)));
}

function acceptStudents(records, label, startedAt) {
  if (!Array.isArray(records) || records.some((student) =>
    typeof student?.name !== "string" || typeof student.course !== "string"
  )) {
    throw new Error("Invalid student data");
  }

  students = records;
  filterNative();
  const elapsed = Math.round(performance.now() - startedAt);
  setStatus(requestStatus, `${label} · ${records.length} loaded · ${elapsed} ms`, "success");
}

function parseXml(source) {
  const xml = new DOMParser().parseFromString(source, "application/xml");
  if (xml.querySelector("parsererror")) throw new Error("Invalid XML");

  return Array.from(xml.querySelectorAll("student"), (student) => ({
    id: student.getAttribute("id"),
    ...Object.fromEntries(fields.slice(1).map((field) => [field, student.querySelector(field)?.textContent]))
  }));
}

async function loadStudents(url, label, isXml = false) {
  const token = ++latestRequest;
  const startedAt = performance.now();
  setStatus(requestStatus, `Loading ${label}…`, "loading");

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const records = isXml ? parseXml(await response.text()) : (await response.json()).students;
    if (token === latestRequest) acceptStudents(records, label, startedAt);
  } catch (error) {
    if (token === latestRequest) setStatus(requestStatus, `${label} failed · ${error.message}`, "error");
  }
}

byId("loadJson").onclick = () => loadStudents("students.json", "JSON Fetch");
byId("loadXml").onclick = () => loadStudents("students.xml", "XML Fetch", true);
byId("loadApi").onclick = () => loadStudents("api/students", "Python API");
byId("testError").onclick = () => loadStudents("missing-students.json", "HTTP error test");
byId("search").oninput = filterNative;
byId("filterNative").onclick = filterNative;

byId("loadJquery").onclick = () => {
  const token = ++latestRequest;
  const jquery = window.jQuery;
  if (!jquery) {
    setStatus(requestStatus, "jQuery is unavailable. Check the CDN connection.", "error");
    return;
  }

  const startedAt = performance.now();
  setStatus(requestStatus, "Loading jQuery AJAX…", "loading");
  jquery.ajax({
    url: "students.json",
    method: "GET",
    dataType: "json",
    success(data) {
      if (token !== latestRequest) return;
      try {
        acceptStudents(data.students, "jQuery AJAX", startedAt);
      } catch (error) {
        setStatus(requestStatus, `jQuery AJAX failed · ${error.message}`, "error");
      }
    },
    error(xhr, state, error) {
      if (token !== latestRequest) return;
      const message = xhr.status ? `HTTP ${xhr.status}` : error || state;
      setStatus(requestStatus, `jQuery AJAX failed · ${message}`, "error");
    }
  });
};

byId("filterJquery").onclick = () => {
  const jquery = window.jQuery;
  if (!jquery) {
    setStatus(requestStatus, "jQuery is unavailable. Check the CDN connection.", "error");
    return;
  }

  const name = jquery("#search").val().toLowerCase();
  const course = jquery("#course").val();
  displayStudents(jquery.grep(students ?? [], (student) => matchesFilters(student, name, course)));
};

byId("loadCourses").onclick = async () => {
  setStatus(courseStatus, "Loading courses…", "loading");

  try {
    const response = await fetch("courses.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { courses } = await response.json();
    if (!Array.isArray(courses)) throw new Error("Invalid course data");

    const items = courses.map(({ name }) => {
      const item = document.createElement("li");
      item.textContent = name;
      return item;
    });
    byId("courseList").replaceChildren(...items);
    const count = `${courses.length} ${courses.length === 1 ? "course" : "courses"}`;
    setStatus(courseStatus, `${count} loaded.`, "success");
  } catch (error) {
    setStatus(courseStatus, `Course request failed · ${error.message}`, "error");
  }
};
