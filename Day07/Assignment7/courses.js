const mysql = require("mysql2/promise");
const dotenv = require("dotenv");
const { start } = require("repl");
dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NM,
  connectionLimit: 5,
  waitForConnections: true,
});

async function getAllcourses() {
  try {
    let [rows] = await pool.execute("select * from courses");
    return rows;
  } catch (err) {
    console.log("error:", err);
  }
}

async function getCoursesbyId(id) {
  try {
    let [rows] = await pool.execute("select * from courses where course_id=?", [
      id,
    ]);
    return rows;
  } catch (err) {
    console.log("error:", err);
  }
}
async function createCourse(
  coursename,
  description,
  startdate,
  enddate,
  totalplanhours,
) {
  try {
    let [res] = await pool.execute(
      "insert into courses(course_name,description,start_date,end_date,total_planned_hours)values(?,?,?,?,?)",
      [coursename, description, startdate, enddate, totalplanhours],
    );
    let [id] = await pool.execute(
      "select course_id from courses where course_name=?",
      [coursename],
    );
    return id;
  } catch (err) {
    console.log("error:", err);
  }
}

async function updateCourse(
  courseid,
  coursename,
  description,
  startdate,
  enddate,
  totalplanhours,
) {
  try {
    let [res] = await pool.execute(
      "update courses set course_name=?,description=?,start_date=?,end_date=?,total_planned_hours=? where course_id=?",
      [coursename, description, startdate, enddate, totalplanhours, courseid],
    );
    return res.affectedRows;
  } catch (err) {
    console.log("error:", err);
  }
}

async function updateCourseStatus(courseid, status) {
  try {
    let [res] = await pool.execute(
      "update courses set status=? where course_id=?",
      [status, courseid],
    );
    return res.affectedRows;
  } catch (err) {
    console.log("error:", err);
  }
}

async function deleteCourse(courseid) {
  try {
    let [res] = await pool.execute("delete from courses where course_id=?", [
      courseid,
    ]);
    return res.affectedRows;
  } catch (err) {
    console.log("error:", err);
  }
}

async function getCoursesbyStatus(status) {
  try {
    let [res] = await pool.execute("select * from courses where status=?", [
      status,
    ]);
    return res;
  } catch (err) {
    console.log("error:", err);
  }
}

async function main() {
  try {
    //display all courses
    // let rows = await getAllcourses();

    // get course using id
    // let rows = await getCoursesbyId(3);
    //
    // create course
    // let rows = await createCourse(
    //   "System design",
    //   "a system design course ",
    //   "2026-12-10",
    //   "2027-01-12",
    //   120,
    // );
    //
    // update course
    // let rows = await updateCourse(
    //   6,
    //   "system design",
    //   "system arch",
    //   "2026-10-10",
    //   "2026-01-10",
    //   130,
    // );

    //udpate course status by id
    // let rows = await updateCourseStatus(6, "completed");

    //delete course by id
    // let rows = await deleteCourse(6);

    //get courses by status
    let rows = await getCoursesbyStatus("pending");
    console.log(rows);
  } catch (err) {
    console.log("error:", err);
  } finally {
    await pool.end();
  }
}

main();
