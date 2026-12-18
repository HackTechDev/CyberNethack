# Site web CyberNethack

Site statique (HTML, CSS, un peu de JavaScript, sans dépendance) qui présente
les applications du dépôt : le jeu NetHack 5.0.0 en français et en thème
cyberpunk, CyberNethackAndroid, le lanceur, les éditeurs de cartes, de
monstres et de héros, Doom2Nethack, Yadex, le serveur DGameLaunch et le
t-shirt.

Pour le voir : ouvrir `index.html` dans un navigateur, ou

```sh
python3 -m http.server -d website 8000     # puis http://localhost:8000
```

Les liens « README », « Tutoriel »… pointent vers les fichiers des
sous-modules (`../NetHack_MapEditor/…`) : ils marchent depuis une copie
complète du dépôt. Les liens « GitHub » marchent partout.

## Captures (`captures/`)

- copies des captures des sous-modules (`docs/` et `doc/captures/`) ;
- `nethack-jeu.svg` et `nethack-inventaire.svg` : parties de NetHack en
  `language:fr@cyber`, capturées dans tmux (80×24) puis converties par
  `Doom2Nethack/docs/ansi2svg.py` :

```sh
tmux new-session -d -s cap -x 80 -y 24 \
  "env NETHACKOPTIONS='language:fr@cyber,color,time,showexp,!tutorial,role:Samurai' ~/nh/install/games/nethack -u Vitrine"
tmux capture-pane -e -p -t cap > jeu.ans
python3 ../Doom2Nethack/docs/ansi2svg.py jeu.ans captures/nethack-jeu.svg 80 "nethack — Night City"
```

Si une capture change dans un sous-module, la recopier ici.
