# Legacy Data
Two Claude tasks a day each build one 3D history Short and push it. GitHub uploads it to YouTube.

**One-time setup for uploads**
1. console.cloud.google.com: new project, enable YouTube Data API v3, consent screen (External), then Publish app.
2. Create an OAuth client of type Desktop app. Save it as `client_secrets.json` in this folder on your computer.
3. `pip install google-auth-oauthlib && python tools/get_token.py`, then sign in and pick the channel.
4. GitHub > Settings > Secrets and variables > Actions > New secret `YT_TOKEN`: paste all of `token.json`. Delete both files from your computer.

**Private or public:** `config.json` starts as `"private"`: videos upload but nobody sees them. Change it to `"scheduled"` to publish at 9 AM and 2 PM New York time.
**Pause everything:** switch off the two scheduled tasks in Claude.
