const mysql = require("mysql2/promise");
const dotenv = require("dotenv");
const { start } = require("repl");
const { stat } = require("fs/promises");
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

async function getAllmoduels() {
  try {
    let [rows] = await pool.execute("select * from modules");
    return rows;
  } catch (err) {
    console.log("error:", err);
  }
}

async function getModulesbyId(id) {
  try {
    let [rows] = await pool.execute("select * from modules where module_id=?", [
      id,
    ]);
    return rows;
  } catch (err) {
    console.log("error:", err);
  }
}

async function getModulesbycourse(courseid) {
  try {
    let [rows] = await pool.execute("select * from modules where course_id=?", [
      courseid,
    ]);
    return rows;
  } catch (err) {
    console.log("error:", err);
  }
}

async function createModule(courseid, modulename, description, plannedhours) {
  try {
    let [res] = await pool.execute(
      "insert into modules(course_id,module_name,description,planned_hours)values(?,?,?,?)",
      [courseid, modulename, description, plannedhours],
    );
    let [id] = await pool.execute(
      "select module_id from modules where module_name=?",
      [modulename],
    );
    return id;
  } catch (err) {
    console.log("error:", err);
  }
}

async function updateModule(moduleid, modulename, description, plannedhours) {
  try {
    let [res] = await pool.execute(
      "update modules set module_name=?,description=?,planned_hours=? where module_id=?",
      [modulename, description, plannedhours, moduleid],
    );

    return res.affectedRows;
  } catch (err) {
    console.log("error:", err);
  }
}

async function updateModuleStatus(moduleid, status) {
  try {
    let [res] = await pool.execute(
      "update modules set status=? where module_id=?",
      [status, moduleid],
    );

    return res.affectedRows;
  } catch (err) {
    console.log("error:", err);
  }
}

async function deleteModule(moduleid) {
  try {
    let [res] = await pool.execute("delete from modules where module_id=?", [
      moduleid,
    ]);

    return res.affectedRows;
  } catch (err) {
    console.log("error:", err);
  }
}

async function main() {
  try {
    //get all modules
    // let row = await getAllmoduels();
    //
    // get module by id
    // let row = await getModulesbyId(10);
    //
    // get modules by course id
    // let row = await getModulesbycourse(3);
    //
    // create new module
    // let row = await createModule(
    //   4,
    //   "systems basic",
    //   "basic low level stuff",
    //   "10",
    // );
    //
    // update module
    // let res = await updateModule(4, "systems prog", "basic c", "15");

    //update module status
    // let res = await updateModuleStatus(4, "ongoing");
    //
    // delete module
    let res = await deleteModule(16);
    console.log(res);

    // console.log(row);
  } catch (err) {
    console.log("error:", err);
  } finally {
    pool.end();
  }
}

main();
