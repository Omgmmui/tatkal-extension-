import requests
import time

BOT_TOKEN = "8668346701:AAE-1eyOoNa2bx0iV8P7o1ufpdWGDFd7UFo"
CHAT_ID = "8452660638"

def send_message(text):
    url = f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage"
    data = {
        "chat_id": CHAT_ID,
        "text": text
    }
    requests.post(url, data=data)

while True:
    print("Checking Falaknuma Express SL availability SC -> HWH...")

    try:
        send_message("🚆 Falaknuma Express 12704\nSC → HWH\nChecking Sleeper availability...")

    except Exception as e:
        print("Telegram error:", e)

    time.sleep(30)