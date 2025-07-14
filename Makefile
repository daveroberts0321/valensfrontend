# Makefile for SvelteKit Project
# Provides common npm scripts and GitHub workflow helpers

# Run the SvelteKit development server
.PHONY: dev

dev:
	npm run dev

# Build the SvelteKit project for production
.PHONY: build

build:
	npm run build

# Preview the production build locally
.PHONY: preview

preview:
	npm run preview

# Run tests (if available)
.PHONY: test

test:
	npm test

# Lint the codebase (for GitHub Actions or local use)
.PHONY: lint

lint:
	npm run lint

# Format the codebase (for GitHub Actions or local use)
.PHONY: format

format:
	npm run format

# Check types (for GitHub Actions or local use)
.PHONY: check

check:
	npm run check

# Install dependencies
.PHONY: install

install:
	npm install

# Clean node_modules and build output
.PHONY: clean

clean:
	rm -rf node_modules .svelte-kit build

# Help message
.PHONY: help

# github commit and push
.PHONY: commit
# commit default message will be the current date and time
commit:
	git add -A
	git commit -m "$(powershell -Command \"Get-Date -Format 'yyyy-MM-dd_HH-mm-ss'\")"
	git push origin staging

# github pull
.PHONY: pull

pull:
	git pull





help:
	@echo "Makefile for SvelteKit project:"
	@echo "  dev      - Run development server"
	@echo "  build    - Build for production"
	@echo "  preview  - Preview production build"
	@echo "  test     - Run tests"
	@echo "  lint     - Lint codebase"
	@echo "  format   - Format codebase"
	@echo "  check    - Type check codebase"
	@echo "  install  - Install dependencies"
	@echo "  clean    - Remove node_modules and build output" 