# SUTRA-X Universal Kali Makefile

all: install

# Force a clean slate if everything is broken
fix:
	@echo "[*] Wiping corrupted modules and starting fresh..."
	rm -rf node_modules package-lock.json dist
	npm install

install:
	@echo "[*] Checking dependencies..."
	@if [ ! -d "node_modules" ]; then npm install; fi
	@echo "[*] Cleaning previous builds..."
	rm -rf dist
	@echo "[*] Compiling SUTRA-X..."
	# Use the local path directly to avoid npx issues
	./node_modules/.bin/tsc || (echo "[!] Build failed. Running 'make fix'..." && make fix && ./node_modules/.bin/tsc)
	@echo "[*] Setting execution permissions..."
	chmod +x dist/cli/index.js
	@echo "[*] Linking SUTRA-X to system path..."
	@# Remove old broken links/files first
	sudo rm -f /usr/local/bin/sutra-x
	@# Create fresh link
	sudo ln -sf $(CURDIR)/dist/cli/index.js /usr/local/bin/sutra-x || \
	(mkdir -p $(HOME)/.local/bin && ln -sf $(CURDIR)/dist/cli/index.js $(HOME)/.local/bin/sutra-x)
	@echo ""
	@echo "[+] SUCCESS: SUTRA-X has been installed."
	@echo "[+] Type 'sutra-x' to start."

uninstall:
	sudo rm -f /usr/local/bin/sutra-x
	rm -f $(HOME)/.local/bin/sutra-x
	@echo "[+] SUTRA-X removed."
