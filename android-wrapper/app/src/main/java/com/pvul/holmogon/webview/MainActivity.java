package com.pvul.holmogon.webview;
import android.app.Activity;
import android.os.Build;
import android.os.Bundle;
import android.net.Uri;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.view.View;
import android.window.OnBackInvokedDispatcher;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.Collections;
public class MainActivity extends Activity {
    // Virtual origin of the game. Keep it stable: saved progress (localStorage) is bound to it.
    private static final String HOST = "holmogon.local";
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
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return HOST.equals(request.getUrl().getHost()) ? asset(request.getUrl()) : null;
            }
        });
        setContentView(web);
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::handleBack);
        }
        try (java.util.Scanner scanner = new java.util.Scanner(getAssets().open("holmogon.html"), "UTF-8").useDelimiter("\\A")) {
            web.loadDataWithBaseURL("https://" + HOST + "/", scanner.hasNext() ? scanner.next() : "", "text/html", "UTF-8", null);
        } catch (IOException e) { throw new RuntimeException(e); }
    }
    // Serves bundled sounds and sprites; the game never touches the network.
    private WebResourceResponse asset(Uri url) {
        String path = url.getPath() == null ? "" : url.getPath().replaceFirst("^/", "");
        try {
            if (path.startsWith("audio/") || path.startsWith("characters/")) {
                return new WebResourceResponse(mime(path), null, getAssets().open(path));
            }
        } catch (IOException missing) {
            // Falls through to 404: the game then uses its synthesized sounds.
        }
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                Collections.<String, String>emptyMap(), new ByteArrayInputStream(new byte[0]));
    }
    private static String mime(String path) {
        if (path.endsWith(".png")) return "image/png";
        if (path.endsWith(".mp3")) return "audio/mpeg";
        if (path.endsWith(".ogg")) return "audio/ogg";
        return "application/octet-stream";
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
