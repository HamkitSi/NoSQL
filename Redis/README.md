# Redis : mini-cours NoSQL

Ce dossier présente Redis, son intérêt et les manipulations abordées dans trois vidéos de cours. Une fiche introductive complète les trois fiches pratiques.

## Installation sous WSL (Ubuntu / Debian)

Dans le terminal WSL :

```bash
sudo apt update
sudo apt install redis-server -y
redis-server --version
sudo service redis-server start
redis-cli
```

Dans le client Redis :

```redis
PING
```

Le résultat attendu est `PONG`. Redis utilise par défaut le port `6379`. Pour quitter le client, saisir `exit`.

## Supports PDF

| Fiche | Contenu |
|---|---|
| [Introduction à Redis](00-introduction-redis.pdf) | Fonctionnement, intérêt, cache, limites et installation |
| [Vidéo 1](01-video-1.pdf) | Strings, compteurs, TTL, Lists et Sets |
| [Vidéo 2](02-video-2.pdf) | Sorted Sets et Hashes |
| [Vidéo 3](03-video-3.pdf) | Communication en temps réel avec Pub/Sub |

## Vidéos du cours

- [REDIS 1](https://www.youtube.com/watch?v=qeEY4giT3RM)
- [Vidéo 2](https://www.youtube.com/watch?v=cYjx5WSeA9U)
- [Vidéo 3](https://www.youtube.com/watch?v=Y0bgXojSBNw)

Les fiches 1 et 2 s’appuient sur les manipulations réalisées dans Redis. La fiche 3 repose sur une capture du cours et présente des résultats attendus, non vérifiés en local. Les fiches incluent des compléments théoriques et des mini-quiz. Les adresses email utilisées sont fictives.

## Documentation complémentaire

- [Documentation Redis](https://redis.io/docs/latest/)
- [Commandes Redis](https://redis.io/docs/latest/commands/)
