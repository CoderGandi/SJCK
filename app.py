import os
import psycopg
from flask import Flask, render_template, request, redirect, url_for, flash

app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY", "dev-only-change-in-production")


def get_connection():
    database_url = os.environ.get("DATABASE_URL")
    if not database_url:
        raise RuntimeError("DATABASE_URL environment variable is not set.")
    return psycopg.connect(database_url)


def init_db():
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute("""
                CREATE TABLE IF NOT EXISTS prayer_notes (
                    id SERIAL PRIMARY KEY,
                    sender_name VARCHAR(100) NOT NULL DEFAULT 'Anonymous',
                    note_type VARCHAR(50) NOT NULL,
                    message TEXT NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
            """)
        conn.commit()


@app.route("/", methods=["GET"])
def index():
    notes = []
    try:
        init_db()
        with get_connection() as conn:
            with conn.cursor() as cur:
                cur.execute("""
                    SELECT id, sender_name, note_type, message, created_at
                    FROM prayer_notes
                    ORDER BY id DESC
                    LIMIT 20;
                """)
                notes = cur.fetchall()
    except Exception as exc:
        print(f"[DB ERROR] Loading prayer notes failed: {exc}", flush=True)
        flash("Could not load prayer notes right now. Please try again later.", "error")

    return render_template("index.html", notes=notes)


@app.route("/prayer", methods=["POST"])
def submit_prayer():
    name = (request.form.get("name") or "").strip() or "Anonymous"
    note_type = (request.form.get("type") or "Prayer Request").strip()
    message = (request.form.get("message") or "").strip()

    if not message:
        flash("Please write a prayer request or testimony before submitting.", "error")
        return redirect(url_for("index") + "#prayer")

    try:
        init_db()
        with get_connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO prayer_notes (sender_name, note_type, message)
                    VALUES (%s, %s, %s);
                    """,
                    (name, note_type, message),
                )
            conn.commit()
        print(f"[DB SUCCESS] Saved {note_type} from {name}", flush=True)
        flash("Thank you! Your note has been received and saved.", "success")
    except Exception as exc:
        print(f"[DB ERROR] Saving prayer note failed: {exc}", flush=True)
        flash("Sorry, something went wrong saving your note. Please try again.", "error")

    return redirect(url_for("index") + "#prayer")


if __name__ == "__main__":
    app.run(debug=True)
