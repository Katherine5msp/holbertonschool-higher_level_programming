import sqlite3
import csv
import json
from flask import Flask, render_template, request

app = Flask(__name__)


@app.route("/")
def home():
    """Render the home page."""
    return render_template("index.html")


@app.route("/about")
def about():
    """Render the about page."""
    return render_template("about.html")


@app.route("/contact")
def contact():
    """Render the contact page."""
    return render_template("contact.html")


@app.route("/items")
def items():
    """Render the items page from items.json."""
    with open("items.json", "r") as file:
        data = json.load(file)
    return render_template("items.html", items=data.get("items", []))


def read_json_products():
    """Read products from products.json."""
    with open("products.json", "r") as file:
        return json.load(file)


def read_csv_products():
    """Read products from products.csv."""
    with open("products.csv", "r", newline="") as file:
        return list(csv.DictReader(file))


def read_sql_products():
    """Read products from the SQLite database."""
    conn = sqlite3.connect("products.db")
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    cursor.execute("SELECT id, name, category, price FROM Products")
    rows = cursor.fetchall()
    conn.close()
    return [dict(row) for row in rows]


@app.route("/products")
def products():
    """Display products from JSON or CSV, optionally filtered by id."""
    source = request.args.get("source")
    product_id = request.args.get("id")
    if source == "json":
        data = read_json_products()
    elif source == "csv":
        data = read_csv_products()
    elif source == "sql":
        data = read_sql_products()
    else:
        return render_template("product_display.html", error="Wrong source")
    if product_id is not None:
        data = [p for p in data if str(p.get("id")) == product_id]
        if not data:
            return render_template("product_display.html",
                                   error="Product not found")
    return render_template("product_display.html", products=data)


if __name__ == "__main__":
    app.run(debug=True, port=5000)
