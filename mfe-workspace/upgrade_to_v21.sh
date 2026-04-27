#!/bin/bash
# Actualización masiva de MFEs a Angular 21

projects=("shell" "auth-mfe" "process-mfe")

for project in "${projects[@]}"; do
  echo "Actualizando $project..."
  cd "/home/jorge_santos/Documents/Maestria/ArqFrontend/arquitectura-frontend/mfe-workspace/$project"
  
  # Actualizar package.json con versiones de la v21
  cat > package.json <<EOL
{
  "name": "$project",
  "version": "0.0.0",
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build",
    "watch": "ng build --watch --configuration development",
    "test": "ng test"
  },
  "private": true,
  "dependencies": {
    "@angular-architects/module-federation": "^21.2.2",
    "@angular/animations": "^21.2.0",
    "@angular/common": "^21.2.0",
    "@angular/compiler": "^21.2.0",
    "@angular/core": "^21.2.0",
    "@angular/forms": "^21.2.0",
    "@angular/platform-browser": "^21.2.0",
    "@angular/platform-browser-dynamic": "^21.2.0",
    "@angular/router": "^21.2.0",
    "rxjs": "~7.8.0",
    "tslib": "^2.3.0",
    "zone.js": "~0.15.0"
  },
  "devDependencies": {
    "@angular-devkit/build-angular": "^21.2.7",
    "@angular/build": "^21.2.7",
    "@angular/cli": "^21.2.7",
    "@angular/compiler-cli": "^21.2.0",
    "@types/node": "^20.17.19",
    "ngx-build-plus": "^20.0.0",
    "typescript": "~5.9.2"
  }
}
EOL

  # Limpiar node_modules y reinstalar
  rm -rf node_modules package-lock.json
  npm install --legacy-peer-deps
done
