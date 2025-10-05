import webview
import threading
import time
from app import app  # import our app (flask)

def start_flask():
    """Deploying Flask-server"""
    app.run(host='127.0.0.1', port=5000, debug=False, use_reloader=False)

if __name__ == '__main__':
    
    t = threading.Thread(target=start_flask)
    t.daemon = True
    t.start()
    
    # waiting
    time.sleep(1)
    
    # Create and open
    window = webview.create_window(
        'SoRUPP // Framework', 
        'http://127.0.0.1:5000/',    # URL of user's flask app
        width=1200, height=800       # window size
    )
    
    webview.start()  # launching main loop