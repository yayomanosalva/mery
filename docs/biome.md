

* **Biome:**

---

### 🚀 Ejemplo de configuración con Biome

1. Instalar:

   ```bash
   bun add -D @biomejs/biome
   ```

2. Crear archivo `biome.json` en la raíz:

   ```json
   {
     "$schema": "https://biomejs.dev/schemas/1.7.0/schema.json",
     "formatter": {
       "enabled": true,
       "indentWidth": 2,
       "lineWidth": 100
     },
     "linter": {
       "enabled": true,
       "rules": {
         "recommended": true
       }
     },
     "organizeImports": {
       "enabled": true
     }
   }
   ```

3. Agregar en `package.json` o `bunfig.toml` scripts:

   ```json
   {
     "scripts": {
       "lint": "biome check .",
       "format": "biome format . --write"
     }
   }
   ```

4. Ejecutar:

   ```bash
   bun run lint
   bun run format
   ```

---
