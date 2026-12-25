1. Unity Hub: установи Unity 6 с Android Build Support.
2. Создай НОВЫЙ проект 2D (не тот, где лежит Holmogon.cs).
3. Window > Package Manager > + > Add package from git URL (нужен установленный Git):
   https://github.com/gree/unity-webview.git?path=/dist/package-nofragment
4. Скопируй папки Scripts и StreamingAssets из Assets в Assets проекта.
5. File > Build Profiles: Android > Switch Platform, добавь открытую сцену.
6. Player Settings > Orientation: Portrait. Затем Build (или Build And Run).

В редакторе по кнопке Play игра не показывается: это нормально.
