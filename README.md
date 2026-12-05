# Enlace Curricular

Plataforma web estática (100 % offline, sin dependencias externas) para explorar, secuenciar y contrastar los **Objetivos de Aprendizaje (OA)** del **Currículum Nacional de Chile (MINEDUC)**, sus relaciones de prerrequisito y su cobertura en pruebas estandarizadas (**PAES M1**, **PAES M2** y **SIMCE**).

- **Sitio publicado (GitHub Pages):** https://profeangel.github.io/enlace-curricular/

## Cobertura actual y hoja de ruta

- **Disponible actualmente:** **Matemática · 7° Básico a 4° Medio** (Plan de Formación General: **71 Objetivos de Aprendizaje**, 4 ejes temáticos, Objetivos de Habilidades y Actitudes oficiales MINEDUC, y 141 conexiones directas indispensables + 208 complementarias).
- **Pendiente de incorporación:** tramo **1° a 6° Básico** y las demás asignaturas del Plan de Formación General (la arquitectura modular ya deja preparado el selector de asignaturas, ciclos `1B–6B` / `7B–2M` / `3M–4M` y el almacenamiento aislado por asignatura).

## Vistas incluidas

1. **Inicio:** descripción general, alcance curricular, selector de asignaturas y previsualizaciones animadas.
2. **Panorama Global:** matriz completa por unidades o ejes temáticos con resaltado de prerrequisitos y proyecciones.
3. **Planificación Personalizada:** tablero editable por curso para reorganizar unidades, detectar dependencias invertidas y consultar/copiar los OA de Conocimiento, Habilidades y Actitudes.
4. **Comparar:** contraste lado a lado (o apilado en tablet/móvil) entre la base oficial de referencia y escenarios guardados.
5. **Mapa de Relaciones:** red interactiva y matriz por nivel y eje con recorrido completo o de paso inmediato.

## Estructura del repositorio

- `index.html`: aplicación web completa (HTML, CSS responsivo y JS nativo sin dependencias externas).
- `data/catalogo_asignaturas.js`: catálogo de niveles (`1°B–4°M`), asignaturas del Plan de Formación General y pruebas estandarizadas.
- `data/base_curricular_7B_4M.js`: inventario oficial de los 71 OA de Matemática, etiquetas PAES/SIMCE y Objetivos de Habilidades y Actitudes.
- `data/relaciones_orden.js`: relaciones curriculares cargadas por defecto en la aplicación.
- `relaciones_curriculares_matematica_7B_4M.md`: documento fuente legible y autoexplicativo de las relaciones curriculares, importable directamente desde la aplicación.
