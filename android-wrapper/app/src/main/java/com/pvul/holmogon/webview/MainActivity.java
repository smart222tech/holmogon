package com.pvul.holmogon.webview;
import android.app.Activity;
import android.os.Build;
import android.os.Bundle;
import android.window.OnBackInvokedDispatcher;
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
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::handleBack);
        }
        try {
            String html = readAsset("holmogon.html");
            html = html.replace("</body>", "<script>" + readAsset("android.js") + "</script></body>");
            web.loadDataWithBaseURL("https://holmogon.local/", html, "text/html", "UTF-8", null);
        } catch (Exception e) { throw new RuntimeException(e); }
    }
    private String readAsset(String name) throws java.io.IOException {
        try (java.util.Scanner scanner = new java.util.Scanner(getAssets().open(name), "UTF-8").useDelimiter("\\A")) {
            return scanner.hasNext() ? scanner.next() : "";
        }
    }
    private void handleBack() {
        web.evaluateJavascript("window.androidBack ? androidBack() : 'exit'", result -> {
            if (!"\"handled\"".equals(result)) finish();
        });
    }
    // Android 13+ uses OnBackInvokedCallback, older versions use onBackPressed.
    @Override public void onBackPressed() {
        handleBack();
    }
    @Override protected void onPause() {
        web.evaluateJavascript("window.pauseGame && pauseGame()", null);
        web.onPause();
        super.onPause();
    }
    @Override protected void onResume() {
        super.onResume();
        web.onResume();
    }
}
