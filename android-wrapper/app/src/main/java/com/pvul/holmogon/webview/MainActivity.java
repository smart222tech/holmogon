package com.pvul.holmogon.webview;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.view.View;
public class MainActivity extends Activity {
    private WebView web;
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setMediaPlaybackRequiresUserGesture(false);
        web.getSettings().setAllowFileAccess(false);
        web.getSettings().setAllowContentAccess(false);
        web.setWebViewClient(new WebViewClient());
        setContentView(web);
        try {
            java.io.InputStream in = getAssets().open("holmogon.html");
            java.util.Scanner scanner = new java.util.Scanner(in, "UTF-8").useDelimiter("\\A");
            String html = scanner.hasNext() ? scanner.next() : "";
            scanner.close();
            web.loadDataWithBaseURL("https://holmogon.local/", html, "text/html", "UTF-8", null);
        } catch (Exception e) { throw new RuntimeException(e); }
    }
    @Override public void onBackPressed() {
        if (web != null) web.evaluateJavascript("document.getElementById('menu') && (document.getElementById('menu').style.display='')", null);
    }
}
