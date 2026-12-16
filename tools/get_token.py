"""Run once on your computer: pip install google-auth-oauthlib, then python tools/get_token.py
Needs client_secrets.json beside this repo's README. Saves token.json: paste its contents into the GitHub secret YT_TOKEN."""
from google_auth_oauthlib.flow import InstalledAppFlow
c=InstalledAppFlow.from_client_secrets_file("client_secrets.json",["https://www.googleapis.com/auth/youtube.upload"]).run_local_server(port=0,access_type="offline",prompt="consent")
open("token.json","w").write(c.to_json());print("Saved token.json. Copy it into GitHub > Settings > Secrets > Actions > YT_TOKEN, then delete it.")
