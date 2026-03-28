# Local Setup Guide

1. Clone repo
2. Copy `.env.example` to `.env`
3. Run `npm install`
4. Run `make db` (starts docker DBs)
5. Run `make dev` (starts backend and frontend)
6. Add `127.0.0.1 lvh.me admin.lvh.me acme.lvh.me` to `/etc/hosts` if lvh.me does not resolve locally.
