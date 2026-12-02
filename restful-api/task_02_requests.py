#!/usr/bin/python3
"""Fetch posts from JSONPlaceholder and print or save them."""
import csv


import requests


def fetch_and_print_posts():
    """Fetch posts, print status code, then print each title."""
    response = requests.get("https://jsonplaceholder.typicode.com/posts")
    print("Status Code: {}".format(response.status_code))
    if response.status_code == 200:
        posts = response.json()
        for post in posts:
            print(post["title"])


def fetch_and_save_posts():
    """Fetch posts and save id, title and body to posts.csv."""
    response = requests.get("https://jsonplaceholder.typicode.com/posts")
    if response.status_code == 200:
        posts = response.json()
        data = [{"id": p["id"], "title": p["title"], "body": p["body"]}
                for p in posts]
        with open("posts.csv", "w", newline="") as csvfile:
            writer = csv.DictWriter(csvfile,
                                    fieldnames=["id", "title", "body"])
            writer.writeheader()
            writer.writerows(data)
