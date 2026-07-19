const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "1912",
    database: "typing_test_app"
});

db.connect((err) => {

    if(err){
        console.log("Database Error");
        console.log(err);
        return;
    }

    console.log("MySQL Connected");

});

module.exports = db;