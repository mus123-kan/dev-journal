from flask import Flask, jsonify, request
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)

# MySQL Connection
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="Muskan@123",
    database="devjournal"
)

cursor = db.cursor(dictionary=True)

# ==========================
# REGISTER USER
# ==========================
@app.route("/register", methods=["POST"])
def register():

    data = request.json

    sql = """
    INSERT INTO users
    (username, email, password)
    VALUES (%s,%s,%s)
    """

    values = (
        data["username"],
        data["email"],
        data["password"]
    )

    cursor.execute(sql, values)
    db.commit()

    return jsonify({
        "message": "User Registered Successfully"
    })


# ==========================
# LOGIN USER
# ==========================
@app.route("/login", methods=["POST"])
def login():

    data = request.json

    sql = """
    SELECT * FROM users
    WHERE email=%s AND password=%s
    """

    values = (
        data["email"],
        data["password"]
    )

    cursor.execute(sql, values)

    user = cursor.fetchone()

    if user:
        return jsonify({
            "success": True,
            "user": user
        })

    return jsonify({
        "success": False,
        "message": "Invalid Email or Password"
    })


# ==========================
# GET ALL ENTRIES
# ==========================
@app.route("/entries", methods=["GET"])
def get_entries():

    cursor.execute("SELECT * FROM entries")

    entries = cursor.fetchall()

    return jsonify(entries)


# ==========================
# ADD ENTRY
# ==========================
@app.route("/entries", methods=["POST"])
def add_entry():

    data = request.json

    sql = """
    INSERT INTO entries
    (title, learning, mood, hours, skills)
    VALUES (%s,%s,%s,%s,%s)
    """

    values = (
        data["title"],
        data["learning"],
        data["mood"],
        data["hours"],
        data["skills"]
    )

    cursor.execute(sql, values)
    db.commit()

    return jsonify({
        "message": "Entry Added"
    })


# ==========================
# UPDATE ENTRY
# ==========================
@app.route("/entries/<int:id>", methods=["PUT"])
def update_entry(id):

    data = request.json

    sql = """
    UPDATE entries
    SET title=%s,
        learning=%s,
        mood=%s,
        hours=%s,
        skills=%s
    WHERE id=%s
    """

    values = (
        data["title"],
        data["learning"],
        data["mood"],
        data["hours"],
        data["skills"],
        id
    )

    cursor.execute(sql, values)
    db.commit()

    return jsonify({
        "message": "Updated"
    })


# ==========================
# DELETE ENTRY
# ==========================
@app.route("/entries/<int:id>", methods=["DELETE"])
def delete_entry(id):

    cursor.execute(
        "DELETE FROM entries WHERE id=%s",
        (id,)
    )

    db.commit()

    return jsonify({
        "message": "Deleted"
    })


if __name__ == "__main__":
    app.run(debug=True)