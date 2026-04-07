# filename: seed_admin.py
# Usage:
#   1) Activate your virtual environment
#   2) Ensure your .env (or environment) has DB_URL and SECRET_KEY set for the backend
#   3) Run:
#        python seed_admin.py --email admin@example.com --password admin123
#
# Notes:
# - Creates a new admin with the given email, or updates the password if it already exists.
# - Run this from the backend project root so "app" is importable.

import argparse
import sys

def main():
    parser = argparse.ArgumentParser(description="Seed or update an admin user.")
    parser.add_argument("--email", required=True, help="Admin email (e.g., admin@example.com)")
    parser.add_argument("--password", required=True, help="Admin password")
    args = parser.parse_args()

    # Import backend modules after parsing to show clearer errors if path is wrong
    try:
        from app.db import SessionLocal
        from app.models import Admin
        from app.auth import hash_password
    except Exception as e:
        print("ERROR: Could not import backend modules.")
        print("Make sure you run this from the backend project root and that your Python path includes it.")
        print(f"Details: {e}")
        sys.exit(1)

    email = args.email.strip().lower()
    pw_hash = hash_password(args.password)

    db = SessionLocal()
    try:
        admin = db.query(Admin).filter(Admin.email == email).first()
        if admin:
            admin.password_hash = pw_hash
            db.commit()
            print(f"[OK] Updated password for existing admin: {email}")
        else:
            admin = Admin(email=email, password_hash=pw_hash)
            db.add(admin)
            db.commit()
            print(f"[OK] Created new admin: {email}")
    except Exception as e:
        db.rollback()
        print("[ERROR] Failed to seed admin.")
        print(f"Details: {e}")
        sys.exit(1)
    finally:
        db.close()

if __name__ == "__main__":
    main()
