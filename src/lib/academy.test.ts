import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { mapLink, seatsLeft, studentKey, teacherSchema, teacherLineLink, PUBLIC_TEACHER_FIELDS } from "./academy";

describe("academy rules", () => {
  test("LINE ID is saved with teacher contact data", () => {
    const teacher = teacherSchema.parse({ name: "測試老師", title: "", category: "", summary: "", experience: "", contact: "0912345678", line_id: " teacher.id ", regions: [], photo_path: "", gallery_paths: [] });
    assert.equal(teacher.contact, "0912345678");
    assert.equal(teacher.line_id, "teacher.id");
  });
  test("LINE ID opens its encoded friend page, empty IDs have no link", () => {
    assert.equal(teacherLineLink(" teacher.id "), "https://line.me/ti/p/~teacher.id");
    assert.equal(teacherLineLink("@teacher"), "https://line.me/ti/p/~%40teacher");
    assert.equal(teacherLineLink(" "), "");
  });
  test("public teacher data excludes contact phone and LINE ID", () => {
    const fields = PUBLIC_TEACHER_FIELDS.split(",");
    assert.equal(fields.includes("contact"), false);
    assert.equal(fields.includes("line_id"), false);
    assert.equal(fields.includes("name"), true);
  });
  test("capacity limits seats, 0 means unlimited", () => {
    assert.equal(seatsLeft(20, 18), 2);
    assert.equal(seatsLeft(20, 25), 0);
    assert.equal(seatsLeft(0, 99), null);
  });
  test("location without map url falls back to Google Maps search", () => {
    assert.ok(mapLink("台北101", "").includes("google.com/maps/search"));
    assert.equal(mapLink("", ""), "");
  });
  test("same phone with different formatting is the same student", () => {
    assert.equal(studentKey("0912-345 678"), studentKey("0912345678"));
  });
  test("teacher requires a name", () => {
    assert.equal(teacherSchema.safeParse({ name: "", title: "", category: "", summary: "", experience: "", contact: "", regions: [], photo_path: "", gallery_paths: [] }).success, false);
  });
});
