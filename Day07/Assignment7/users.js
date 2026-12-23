const mysql = require("mysql2/promise");
const dotenv = require("dotenv");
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

async function getALlusers() {
  try {
    let [rows] = await pool.execute("Select * from users");
    return rows;
  } catch (err) {
    console.log("error:", err);
  }
}

async function getUsersbyid(id) {
  try {
    let [rows] = await pool.execute("Select * from users where user_id=?", [
      id,
    ]);
    return rows;
  } catch (err) {
    console.log("Error:", err);
  }
}

async function getUsersbyemail(email) {
  try {
    let [rows] = await pool.execute("Select * from users where email=?", [
      email,
    ]);
    return rows;
  } catch (err) {
    console.log("Error:", err);
  }
}

async function createUser(name, email, password, phone, designation, role) {
  try {
    let [res] = await pool.execute(
      "insert into users(name,email,password,phone,designation,role) values(?,?,?,?,?,?)",
      [name, email, password, phone, designation, role],
    );
    let [id] = await pool.execute("select user_id from users where name=?", [
      name,
    ]);
    return id;
  } catch (err) {
    console.log("Error:", err);
  }
}

async function updateUser(id, name, phone, designation) {
  try {
    let [res] = await pool.execute(
      "update users set name=?,phone=?,designation=? where user_id=?",
      [name, phone, designation, id],
    );
    return res.affectedRows;
  } catch (err) {
    console.log("error:", err);
  }
}

async function updateUserStatus(id, status) {
  try {
    let [res] = await pool.execute(
      "update users set status=? where user_id=?",
      [status, id],
    );
    return res.affectedRows;
  } catch (err) {
    console.log("error:", err);
  }
}

async function deleteUser(id) {
  try {
    let [res] = await pool.execute("delete from users where user_id=?", [id]);
    return res.affectedRows;
  } catch (err) {
    console.log("error:", err);
  }
}

async function main() {
  try {
    //get all users
    let rows = await getALlusers();
    //
    // get users by id
    // let rows = await getUsersbyid(1);
    //
    // get users by email
    // let rows = await getUsersbyemail("jamie.lee@example.com");
    console.log(rows);
    //
    // create user
    // let res = await createUser(
    //   "praj",
    //   "praj@gmail.com",
    //   "prajwal",
    //   "9029302930",
    //   "Manager",
    //   "staff",
    // );
    //
    // update user
    // let res = await updateUser(6, "prajwal", "000000000", "CEO");
    //
    // update user status
    // let res = await updateUserStatus(6, "inactive");
    //
    // delete user
    // let res = await deleteUser(6);
    // console.log(res);
  } catch (err) {
    console.log("error:", err);
  } finally {
    await pool.end();
  }
}

main();
