.PHONY: dev down build db

dev:
	docker compose up -d
	npm run dev --workspaces

down:
	docker compose down

build:
	docker compose build

db:
	docker compose up -d postgres mongo redis postgres-admin mongo-express
