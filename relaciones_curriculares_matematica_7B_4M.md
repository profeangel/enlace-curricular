# Relaciones Curriculares — Matemática (7° Básico a 4° Medio, Chile)

Este documento reúne el mapa oficial de dependencias entre los **71 Objetivos de Aprendizaje (OA)** de Matemática del Plan de Formación General del MINEDUC (Chile), desde **7° Básico hasta 4° Medio**.

## Cómo leer este archivo

Cada encabezado (`###`) corresponde a un **Objetivo de Aprendizaje de origen** y lista los objetivos posteriores que dependen directamente de él (dirección hacia adelante):

- **Esencial (`>>`):** el objetivo de origen es un **prerrequisito directo indispensable** para abordar el objetivo listado. Esta lista está depurada de conexiones redundantes por transitividad (si `A >> B` y `B >> C`, no se repite `A >> C` como directo).
- **Complementario (`~>`):** el objetivo de origen aporta una **conexión complementaria** que profundiza o articula el objetivo listado, sin constituir un bloqueo obligatorio.

## Resumen del conjunto de relaciones

- **Objetivos cubiertos:** 71 (19 en 7°B, 17 en 8°B, 15 en 1°M, 12 en 2°M, 4 en 3°M, 4 en 4°M).
- **Conexiones directas indispensables (`>>`):** 141 (0 ciclos, 0 redundancias transitivas).
- **Conexiones complementarias (`~>`):** 208.

## Cómo actualizar las relaciones en la aplicación web

Este mismo archivo puede editarse y cargarse directamente en **Enlace Curricular** desde el menú superior:

1. Abre **Escenarios y exportación → Importar archivo de relaciones (.md / .json)**.
2. Selecciona este archivo `.md` modificado (el sitio detecta automáticamente las relaciones directas y actualiza las vistas y el Mapa de Relaciones).
3. Si deseas conservar los cambios como archivo base del sitio, utiliza **Exportar archivo de relaciones (.js)** y reemplaza `data/relaciones_orden.js`.

---

### 7B OA01 Adición y sustracción de números enteros
- **Esencial (`>>`):**
  - 7B OA06 Lenguaje algebraico y generalización
  - 7B OA17 Medidas de tendencia central y rango
  - 8B OA01 Multiplicación y división de números enteros
- **Complementario (`~>`):** *(Ninguno directo)*

### 7B OA02 Multiplicación y división de fracciones positivas
- **Esencial (`>>`):**
  - 7B OA03 Problemas con fracciones y decimales positivos
- **Complementario (`~>`):**
  - 7B OA06 Lenguaje algebraico y generalización

### 7B OA03 Problemas con fracciones y decimales positivos
- **Esencial (`>>`):**
  - 7B OA04 Concepto y cálculo de porcentaje
  - 7B OA05 Potencias de base 10 con exponente natural
  - 7B OA08 Proporciones directas e inversas
  - 7B OA12 Construcciones geométricas (regla/compás o software)
  - 7B OA13 Área de triángulos, paralelogramos y trapecios
  - 7B OA14 Ángulos interiores y exteriores de polígonos
  - 8B OA02 Multiplicación y división de racionales en problemas
- **Complementario (`~>`):**
  - 7B OA06 Lenguaje algebraico y generalización
  - 7B OA07 Reducción de expresiones algebraicas
  - 7B OA09 Ecuaciones e inecuaciones lineales (coef. enteros)
  - 8B OA13 Transformaciones isométricas (traslación, rotación, reflexión)

### 7B OA04 Concepto y cálculo de porcentaje
- **Esencial (`>>`):**
  - 7B OA15 Muestreo y estimación porcentual de población
  - 7B OA16 Tablas de frecuencias absolutas y relativas
  - 8B OA05 Variaciones porcentuales en contextos diversos
- **Complementario (`~>`):**
  - 7B OA08 Proporciones directas e inversas

### 7B OA05 Potencias de base 10 con exponente natural
- **Esencial (`>>`):**
  - 8B OA03 Propiedades de potencias (base y exp. natural)
- **Complementario (`~>`):**
  - 8B OA11 Área y volumen de prismas rectos y cilindros

### 7B OA06 Lenguaje algebraico y generalización
- **Esencial (`>>`):**
  - 7B OA07 Reducción de expresiones algebraicas
  - 7B OA08 Proporciones directas e inversas
  - 7B OA13 Área de triángulos, paralelogramos y trapecios
  - 8B OA03 Propiedades de potencias (base y exp. natural)
  - 1M OA01 Operaciones con números racionales en forma simbólica
- **Complementario (`~>`):**
  - 7B OA04 Concepto y cálculo de porcentaje
  - 7B OA05 Potencias de base 10 con exponente natural
  - 7B OA12 Construcciones geométricas (regla/compás o software)
  - 7B OA17 Medidas de tendencia central y rango
  - 8B OA01 Multiplicación y división de números enteros

### 7B OA07 Reducción de expresiones algebraicas
- **Esencial (`>>`):**
  - 7B OA09 Ecuaciones e inecuaciones lineales (coef. enteros)
  - 8B OA06 Operaciones con expresiones algebraicas
- **Complementario (`~>`):**
  - 7B OA08 Proporciones directas e inversas
  - 7B OA10 Relación tabla y gráfica en plano cartesiano
  - 7B OA11 El círculo: perímetro y área
  - 7B OA13 Área de triángulos, paralelogramos y trapecios
  - 8B OA03 Propiedades de potencias (base y exp. natural)
  - 8B OA05 Variaciones porcentuales en contextos diversos
  - 8B OA13 Transformaciones isométricas (traslación, rotación, reflexión)

### 7B OA08 Proporciones directas e inversas
- **Esencial (`>>`):**
  - 7B OA10 Relación tabla y gráfica en plano cartesiano
  - 7B OA11 El círculo: perímetro y área
  - 8B OA05 Variaciones porcentuales en contextos diversos
  - 8B OA15 Medidas de posición: percentiles y cuartiles
  - 1M OA14 Reglas de probabilidad (aditiva y multiplicativa)
- **Complementario (`~>`):**
  - 7B OA09 Ecuaciones e inecuaciones lineales (coef. enteros)
  - 7B OA13 Área de triángulos, paralelogramos y trapecios
  - 7B OA15 Muestreo y estimación porcentual de población
  - 7B OA16 Tablas de frecuencias absolutas y relativas
  - 7B OA18 Probabilidades experimentales y regla de Laplace

### 7B OA09 Ecuaciones e inecuaciones lineales (coef. enteros)
- **Esencial (`>>`):**
  - 7B OA14 Ángulos interiores y exteriores de polígonos
  - 8B OA07 Noción de función y función lineal
  - 8B OA08 Modelación y resolución de ecuaciones lineales
- **Complementario (`~>`):**
  - 7B OA10 Relación tabla y gráfica en plano cartesiano
  - 7B OA11 El círculo: perímetro y área
  - 7B OA13 Área de triángulos, paralelogramos y trapecios
  - 7B OA17 Medidas de tendencia central y rango

### 7B OA10 Relación tabla y gráfica en plano cartesiano
- **Esencial (`>>`):**
  - 8B OA07 Noción de función y función lineal
  - 8B OA13 Transformaciones isométricas (traslación, rotación, reflexión)
  - 8B OA16 Evaluación crítica de presentación de datos
- **Complementario (`~>`):**
  - 7B OA16 Tablas de frecuencias absolutas y relativas
  - 7B OA19 Frecuencia relativa vs. probabilidad teórica
  - 8B OA12 Teorema de Pitágoras y aplicaciones

### 7B OA11 El círculo: perímetro y área
- **Esencial (`>>`):**
  - 8B OA11 Área y volumen de prismas rectos y cilindros
  - 1M OA06 Área y perímetro de sectores y segmentos circulares
  - 1M OA11 Homotecia vectorial y producto de vector por escalar
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias
- **Complementario (`~>`):**
  - 7B OA10 Relación tabla y gráfica en plano cartesiano
  - 7B OA12 Construcciones geométricas (regla/compás o software)
  - 7B OA13 Área de triángulos, paralelogramos y trapecios
  - 8B OA04 Raíces cuadradas de números naturales
  - 8B OA12 Teorema de Pitágoras y aplicaciones
  - 8B OA16 Evaluación crítica de presentación de datos
  - 1M OA03 Productos notables y factorización (COPISI)
  - 1M OA08 Homotecia en el plano
  - 1M OA10 Semejanza de figuras y proporcionalidad
  - 2M OA01 Operaciones y estimaciones con números reales
  - 2M OA03 Función cuadrática f(x) = ax² + bx + c

### 7B OA12 Construcciones geométricas (regla/compás o software)
- **Esencial (`>>`):**
  - 8B OA13 Transformaciones isométricas (traslación, rotación, reflexión)
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias
- **Complementario (`~>`):**
  - 7B OA10 Relación tabla y gráfica en plano cartesiano
  - 7B OA11 El círculo: perímetro y área
  - 7B OA13 Área de triángulos, paralelogramos y trapecios
  - 7B OA14 Ángulos interiores y exteriores de polígonos
  - 8B OA11 Área y volumen de prismas rectos y cilindros
  - 8B OA12 Teorema de Pitágoras y aplicaciones
  - 1M OA06 Área y perímetro de sectores y segmentos circulares
  - 2M OA01 Operaciones y estimaciones con números reales

### 7B OA13 Área de triángulos, paralelogramos y trapecios
- **Esencial (`>>`):**
  - 8B OA04 Raíces cuadradas de números naturales
  - 8B OA11 Área y volumen de prismas rectos y cilindros
  - 1M OA03 Productos notables y factorización (COPISI)
  - 1M OA10 Semejanza de figuras y proporcionalidad
- **Complementario (`~>`):**
  - 7B OA14 Ángulos interiores y exteriores de polígonos
  - 8B OA06 Operaciones con expresiones algebraicas
  - 8B OA13 Transformaciones isométricas (traslación, rotación, reflexión)
  - 2M OA03 Función cuadrática f(x) = ax² + bx + c

### 7B OA14 Ángulos interiores y exteriores de polígonos
- **Esencial (`>>`):**
  - 8B OA12 Teorema de Pitágoras y aplicaciones
  - 8B OA13 Transformaciones isométricas (traslación, rotación, reflexión)
- **Complementario (`~>`):**
  - 7B OA06 Lenguaje algebraico y generalización
  - 7B OA07 Reducción de expresiones algebraicas
  - 7B OA09 Ecuaciones e inecuaciones lineales (coef. enteros)
  - 7B OA12 Construcciones geométricas (regla/compás o software)
  - 7B OA13 Área de triángulos, paralelogramos y trapecios

### 7B OA15 Muestreo y estimación porcentual de población
- **Esencial (`>>`):**
  - 8B OA16 Evaluación crítica de presentación de datos
- **Complementario (`~>`):**
  - 7B OA16 Tablas de frecuencias absolutas y relativas
  - 7B OA17 Medidas de tendencia central y rango
  - 7B OA18 Probabilidades experimentales y regla de Laplace
  - 7B OA19 Frecuencia relativa vs. probabilidad teórica
  - 8B OA15 Medidas de posición: percentiles y cuartiles

### 7B OA16 Tablas de frecuencias absolutas y relativas
- **Esencial (`>>`):**
  - 7B OA17 Medidas de tendencia central y rango
  - 7B OA18 Probabilidades experimentales y regla de Laplace
- **Complementario (`~>`):**
  - 7B OA15 Muestreo y estimación porcentual de población

### 7B OA17 Medidas de tendencia central y rango
- **Esencial (`>>`):**
  - 8B OA15 Medidas de posición: percentiles y cuartiles
  - 8B OA16 Evaluación crítica de presentación de datos
- **Complementario (`~>`):**
  - 7B OA03 Problemas con fracciones y decimales positivos
  - 7B OA15 Muestreo y estimación porcentual de población
  - 7B OA18 Probabilidades experimentales y regla de Laplace
  - 7B OA19 Frecuencia relativa vs. probabilidad teórica
  - 4M OA01 Decisiones financieras: porcentajes, tasas de interés e índices

### 7B OA18 Probabilidades experimentales y regla de Laplace
- **Esencial (`>>`):**
  - 7B OA19 Frecuencia relativa vs. probabilidad teórica
- **Complementario (`~>`):**
  - 7B OA15 Muestreo y estimación porcentual de población
  - 7B OA16 Tablas de frecuencias absolutas y relativas
  - 1M OA13 Análisis y comparación de estudios estadísticos

### 7B OA19 Frecuencia relativa vs. probabilidad teórica
- **Esencial (`>>`):**
  - 8B OA17 Principio combinatorio multiplicativo
- **Complementario (`~>`):**
  - 7B OA04 Concepto y cálculo de porcentaje
  - 7B OA15 Muestreo y estimación porcentual de población
  - 7B OA16 Tablas de frecuencias absolutas y relativas
  - 7B OA18 Probabilidades experimentales y regla de Laplace
  - 1M OA13 Análisis y comparación de estudios estadísticos

### 8B OA01 Multiplicación y división de números enteros
- **Esencial (`>>`):**
  - 8B OA02 Multiplicación y división de racionales en problemas
  - 8B OA03 Propiedades de potencias (base y exp. natural)
  - 8B OA13 Transformaciones isométricas (traslación, rotación, reflexión)
- **Complementario (`~>`):** *(Ninguno directo)*

### 8B OA02 Multiplicación y división de racionales en problemas
- **Esencial (`>>`):**
  - 8B OA04 Raíces cuadradas de números naturales
  - 8B OA05 Variaciones porcentuales en contextos diversos
  - 8B OA06 Operaciones con expresiones algebraicas
  - 8B OA15 Medidas de posición: percentiles y cuartiles
  - 8B OA17 Principio combinatorio multiplicativo
  - 1M OA01 Operaciones con números racionales en forma simbólica
- **Complementario (`~>`):**
  - 8B OA03 Propiedades de potencias (base y exp. natural)
  - 8B OA13 Transformaciones isométricas (traslación, rotación, reflexión)

### 8B OA03 Propiedades de potencias (base y exp. natural)
- **Esencial (`>>`):**
  - 8B OA04 Raíces cuadradas de números naturales
  - 8B OA06 Operaciones con expresiones algebraicas
  - 1M OA02 Potencias de base racional y exponente entero
- **Complementario (`~>`):**
  - 8B OA05 Variaciones porcentuales en contextos diversos
  - 8B OA17 Principio combinatorio multiplicativo

### 8B OA04 Raíces cuadradas de números naturales
- **Esencial (`>>`):**
  - 8B OA12 Teorema de Pitágoras y aplicaciones
  - 1M OA12 Estadística bivariada / datos agrupados y dispersión
  - 2M OA01 Operaciones y estimaciones con números reales
- **Complementario (`~>`):**
  - 8B OA11 Área y volumen de prismas rectos y cilindros
  - 1M OA03 Productos notables y factorización (COPISI)
  - 1M OA10 Semejanza de figuras y proporcionalidad

### 8B OA05 Variaciones porcentuales en contextos diversos
- **Esencial (`>>`):**
  - 2M OA06 Cambio porcentual constante e interés compuesto
  - 8B OA16 Evaluación crítica de presentación de datos
- **Complementario (`~>`):**
  - 8B OA06 Operaciones con expresiones algebraicas
  - 8B OA07 Noción de función y función lineal
  - 8B OA08 Modelación y resolución de ecuaciones lineales
  - 8B OA09 Inecuaciones lineales con coeficientes racionales
  - 8B OA10 Función afín y representación gráfica
  - 1M OA02 Potencias de base racional y exponente entero
  - 1M OA04 Sistemas de ecuaciones lineales (2x2)

### 8B OA06 Operaciones con expresiones algebraicas
- **Esencial (`>>`):**
  - 8B OA07 Noción de función y función lineal
  - 8B OA08 Modelación y resolución de ecuaciones lineales
  - 1M OA03 Productos notables y factorización (COPISI)
  - 2M OA01 Operaciones y estimaciones con números reales
- **Complementario (`~>`):**
  - 1M OA01 Operaciones con números racionales en forma simbólica
  - 1M OA02 Potencias de base racional y exponente entero

### 8B OA07 Noción de función y función lineal
- **Esencial (`>>`):**
  - 8B OA10 Función afín y representación gráfica
- **Complementario (`~>`):**
  - 8B OA05 Variaciones porcentuales en contextos diversos
  - 8B OA08 Modelación y resolución de ecuaciones lineales
  - 8B OA09 Inecuaciones lineales con coeficientes racionales
  - 1M OA12 Estadística bivariada / datos agrupados y dispersión

### 8B OA08 Modelación y resolución de ecuaciones lineales
- **Esencial (`>>`):**
  - 8B OA09 Inecuaciones lineales con coeficientes racionales
  - 8B OA10 Función afín y representación gráfica
  - 8B OA11 Área y volumen de prismas rectos y cilindros
  - 8B OA12 Teorema de Pitágoras y aplicaciones
  - 1M OA08 Homotecia en el plano
  - 2M OA02 Potencias, raíces enésimas y logaritmos
- **Complementario (`~>`):**
  - 8B OA05 Variaciones porcentuales en contextos diversos

### 8B OA09 Inecuaciones lineales con coeficientes racionales
- **Esencial (`>>`):**
  - 2M OA05 Inversa de una función
- **Complementario (`~>`):**
  - 8B OA10 Función afín y representación gráfica
  - 2M OA01 Operaciones y estimaciones con números reales
  - 2M OA02 Potencias, raíces enésimas y logaritmos

### 8B OA10 Función afín y representación gráfica
- **Esencial (`>>`):**
  - 1M OA04 Sistemas de ecuaciones lineales (2x2)
  - 1M OA05 Relaciones lineales en dos variables f(x,y)=ax+by
  - 2M OA03 Función cuadrática f(x) = ax² + bx + c
- **Complementario (`~>`):**
  - 1M OA12 Estadística bivariada / datos agrupados y dispersión

### 8B OA11 Área y volumen de prismas rectos y cilindros
- **Esencial (`>>`):**
  - 1M OA07 Área y volumen del cono
- **Complementario (`~>`):**
  - 8B OA06 Operaciones con expresiones algebraicas
  - 8B OA12 Teorema de Pitágoras y aplicaciones
  - 1M OA03 Productos notables y factorización (COPISI)
  - 1M OA06 Área y perímetro de sectores y segmentos circulares
  - 1M OA10 Semejanza de figuras y proporcionalidad

### 8B OA12 Teorema de Pitágoras y aplicaciones
- **Esencial (`>>`):**
  - 1M OA06 Área y perímetro de sectores y segmentos circulares
  - 2M OA08 Razones trigonométricas (seno, coseno y tangente)
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias
  - 3M OA01 Números complejos (operatoria y plano complejo)
- **Complementario (`~>`):**
  - 8B OA13 Transformaciones isométricas (traslación, rotación, reflexión)
  - 1M OA08 Homotecia en el plano
  - 1M OA10 Semejanza de figuras y proporcionalidad
  - 1M OA11 Homotecia vectorial y producto de vector por escalar
  - 2M OA01 Operaciones y estimaciones con números reales
  - 2M OA04 Ecuaciones cuadráticas (diversos métodos)

### 8B OA13 Transformaciones isométricas (traslación, rotación, reflexión)
- **Esencial (`>>`):**
  - 8B OA14 Composición de transformaciones isométricas
  - 1M OA08 Homotecia en el plano
  - 2M OA05 Inversa de una función
- **Complementario (`~>`):**
  - 8B OA10 Función afín y representación gráfica
  - 2M OA03 Función cuadrática f(x) = ax² + bx + c
  - 3M OA01 Números complejos (operatoria y plano complejo)
  - 4M OA03 Modelamiento con función potencia y trigonométricas sen(x) y cos(x)
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias

### 8B OA14 Composición de transformaciones isométricas
- **Esencial (`>>`):** *(Ninguno directo)*
- **Complementario (`~>`):**
  - 1M OA08 Homotecia en el plano
  - 1M OA10 Semejanza de figuras y proporcionalidad
  - 3M OA01 Números complejos (operatoria y plano complejo)

### 8B OA15 Medidas de posición: percentiles y cuartiles
- **Esencial (`>>`):**
  - 1M OA12 Estadística bivariada / datos agrupados y dispersión
- **Complementario (`~>`):**
  - 8B OA16 Evaluación crítica de presentación de datos
  - 4M OA01 Decisiones financieras: porcentajes, tasas de interés e índices

### 8B OA16 Evaluación crítica de presentación de datos
- **Esencial (`>>`):**
  - 1M OA12 Estadística bivariada / datos agrupados y dispersión
- **Complementario (`~>`):**
  - 4M OA01 Decisiones financieras: porcentajes, tasas de interés e índices

### 8B OA17 Principio combinatorio multiplicativo
- **Esencial (`>>`):**
  - 1M OA14 Reglas de probabilidad (aditiva y multiplicativa)
- **Complementario (`~>`):** *(Ninguno directo)*

### 1M OA01 Operaciones con números racionales en forma simbólica
- **Esencial (`>>`):**
  - 1M OA02 Potencias de base racional y exponente entero
  - 1M OA04 Sistemas de ecuaciones lineales (2x2)
  - 1M OA05 Relaciones lineales en dos variables f(x,y)=ax+by
  - 1M OA06 Área y perímetro de sectores y segmentos circulares
  - 1M OA08 Homotecia en el plano
  - 1M OA14 Reglas de probabilidad (aditiva y multiplicativa)
- **Complementario (`~>`):** *(Ninguno directo)*

### 1M OA02 Potencias de base racional y exponente entero
- **Esencial (`>>`):**
  - 1M OA03 Productos notables y factorización (COPISI)
  - 1M OA12 Estadística bivariada / datos agrupados y dispersión
  - 2M OA01 Operaciones y estimaciones con números reales
- **Complementario (`~>`):**
  - 1M OA01 Operaciones con números racionales en forma simbólica
  - 1M OA06 Área y perímetro de sectores y segmentos circulares
  - 1M OA07 Área y volumen del cono
  - 1M OA08 Homotecia en el plano
  - 1M OA10 Semejanza de figuras y proporcionalidad
  - 1M OA14 Reglas de probabilidad (aditiva y multiplicativa)

### 1M OA03 Productos notables y factorización (COPISI)
- **Esencial (`>>`):**
  - 2M OA02 Potencias, raíces enésimas y logaritmos
  - 2M OA03 Función cuadrática f(x) = ax² + bx + c
- **Complementario (`~>`):**
  - 1M OA01 Operaciones con números racionales en forma simbólica
  - 1M OA04 Sistemas de ecuaciones lineales (2x2)
  - 1M OA06 Área y perímetro de sectores y segmentos circulares
  - 1M OA07 Área y volumen del cono
  - 2M OA01 Operaciones y estimaciones con números reales

### 1M OA04 Sistemas de ecuaciones lineales (2x2)
- **Esencial (`>>`):**
  - 2M OA09 Aplicaciones de razones trigonométricas y vectores
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias
- **Complementario (`~>`):**
  - 1M OA05 Relaciones lineales en dos variables f(x,y)=ax+by
  - 2M OA03 Función cuadrática f(x) = ax² + bx + c
  - 3M OA01 Números complejos (operatoria y plano complejo)

### 1M OA05 Relaciones lineales en dos variables f(x,y)=ax+by
- **Esencial (`>>`):**
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias
- **Complementario (`~>`):**
  - 1M OA04 Sistemas de ecuaciones lineales (2x2)
  - 1M OA12 Estadística bivariada / datos agrupados y dispersión

### 1M OA06 Área y perímetro de sectores y segmentos circulares
- **Esencial (`>>`):**
  - 3M OA04 Relaciones métricas en la circunferencia
  - 1M OA07 Área y volumen del cono
- **Complementario (`~>`):**
  - 1M OA10 Semejanza de figuras y proporcionalidad
  - 1M OA11 Homotecia vectorial y producto de vector por escalar
  - 2M OA08 Razones trigonométricas (seno, coseno y tangente)
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias

### 1M OA07 Área y volumen del cono
- **Esencial (`>>`):** *(Ninguno directo)*
- **Complementario (`~>`):**
  - 1M OA06 Área y perímetro de sectores y segmentos circulares
  - 1M OA09 Teorema de Tales (desde la homotecia)
  - 1M OA10 Semejanza de figuras y proporcionalidad
  - 2M OA09 Aplicaciones de razones trigonométricas y vectores
  - 4M OA03 Modelamiento con función potencia y trigonométricas sen(x) y cos(x)

### 1M OA08 Homotecia en el plano
- **Esencial (`>>`):**
  - 1M OA11 Homotecia vectorial y producto de vector por escalar
  - 1M OA09 Teorema de Tales (desde la homotecia)
- **Complementario (`~>`):**
  - 3M OA01 Números complejos (operatoria y plano complejo)
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias

### 1M OA09 Teorema de Tales (desde la homotecia)
- **Esencial (`>>`):**
  - 1M OA10 Semejanza de figuras y proporcionalidad
- **Complementario (`~>`):**
  - 1M OA07 Área y volumen del cono
  - 1M OA08 Homotecia en el plano
  - 1M OA11 Homotecia vectorial y producto de vector por escalar
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias

### 1M OA10 Semejanza de figuras y proporcionalidad
- **Esencial (`>>`):**
  - 2M OA08 Razones trigonométricas (seno, coseno y tangente)
  - 3M OA04 Relaciones métricas en la circunferencia
- **Complementario (`~>`):**
  - 1M OA06 Área y perímetro de sectores y segmentos circulares
  - 1M OA07 Área y volumen del cono
  - 1M OA08 Homotecia en el plano
  - 1M OA09 Teorema de Tales (desde la homotecia)
  - 1M OA11 Homotecia vectorial y producto de vector por escalar
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias

### 1M OA11 Homotecia vectorial y producto de vector por escalar
- **Esencial (`>>`):**
  - 2M OA09 Aplicaciones de razones trigonométricas y vectores
- **Complementario (`~>`):**
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias
### 1M OA12 Estadística bivariada / datos agrupados y dispersión
- **Esencial (`>>`):**
  - 1M OA13 Análisis y comparación de estudios estadísticos
- **Complementario (`~>`):**
  - 1M OA04 Sistemas de ecuaciones lineales (2x2)
  - 1M OA05 Relaciones lineales en dos variables f(x,y)=ax+by
  - 1M OA14 Reglas de probabilidad (aditiva y multiplicativa)
  - 3M OA03 Modelos de crecimiento: función exponencial y logarítmica
  - 4M OA01 Decisiones financieras: porcentajes, tasas de interés e índices
### 1M OA13 Análisis y comparación de estudios estadísticos
- **Esencial (`>>`):**
  - 2M OA12 Rol de la probabilidad en la sociedad
- **Complementario (`~>`):**
  - 1M OA12 Estadística bivariada / datos agrupados y dispersión
  - 1M OA14 Reglas de probabilidad (aditiva y multiplicativa)
  - 3M OA03 Modelos de crecimiento: función exponencial y logarítmica
  - 4M OA01 Decisiones financieras: porcentajes, tasas de interés e índices
### 1M OA14 Reglas de probabilidad (aditiva y multiplicativa)
- **Esencial (`>>`):**
  - 1M OA15 Concepto de azar, frecuencias relativas y tabla de Galton
- **Complementario (`~>`):**
  - 1M OA12 Estadística bivariada / datos agrupados y dispersión
  - 1M OA13 Análisis y comparación de estudios estadísticos
### 1M OA15 Concepto de azar, frecuencias relativas y tabla de Galton
- **Esencial (`>>`):**
  - 2M OA10 Variables aleatorias finitas
- **Complementario (`~>`):**
  - 2M OA11 Permutaciones y combinatoria sencilla
### 2M OA01 Operaciones y estimaciones con números reales
- **Esencial (`>>`):**
  - 2M OA02 Potencias, raíces enésimas y logaritmos
  - 2M OA03 Función cuadrática f(x) = ax² + bx + c
- **Complementario (`~>`):**
  - 3M OA01 Números complejos (operatoria y plano complejo)
  - 3M OA02 Decisiones en incerteza: dispersión y prob. condicional
### 2M OA02 Potencias, raíces enésimas y logaritmos
- **Esencial (`>>`):**
  - 2M OA04 Ecuaciones cuadráticas (diversos métodos)
  - 2M OA06 Cambio porcentual constante e interés compuesto
  - 2M OA08 Razones trigonométricas (seno, coseno y tangente)
- **Complementario (`~>`):**
  - 2M OA03 Función cuadrática f(x) = ax² + bx + c
  - 2M OA05 Inversa de una función
  - 3M OA01 Números complejos (operatoria y plano complejo)
  - 4M OA03 Modelamiento con función potencia y trigonométricas sen(x) y cos(x)
  - 4M OA02 Decisiones en incerteza: análisis de datos y modelos binomial y normal
### 2M OA03 Función cuadrática f(x) = ax² + bx + c
- **Esencial (`>>`):**
  - 2M OA04 Ecuaciones cuadráticas (diversos métodos)
- **Complementario (`~>`):**
  - 3M OA03 Modelos de crecimiento: función exponencial y logarítmica
  - 4M OA01 Decisiones financieras: porcentajes, tasas de interés e índices
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias
### 2M OA04 Ecuaciones cuadráticas (diversos métodos)
- **Esencial (`>>`):**
  - 2M OA05 Inversa de una función
  - 3M OA01 Números complejos (operatoria y plano complejo)
  - 3M OA04 Relaciones métricas en la circunferencia
  - 4M OA03 Modelamiento con función potencia y trigonométricas sen(x) y cos(x)
- **Complementario (`~>`):**
  - 3M OA03 Modelos de crecimiento: función exponencial y logarítmica
  - 4M OA01 Decisiones financieras: porcentajes, tasas de interés e índices
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias
### 2M OA05 Inversa de una función
- **Esencial (`>>`):**
  - 3M OA03 Modelos de crecimiento: función exponencial y logarítmica
- **Complementario (`~>`):**
  - 4M OA03 Modelamiento con función potencia y trigonométricas sen(x) y cos(x)
### 2M OA06 Cambio porcentual constante e interés compuesto
- **Esencial (`>>`):**
  - 3M OA03 Modelos de crecimiento: función exponencial y logarítmica
- **Complementario (`~>`):**
  - 4M OA02 Decisiones en incerteza: análisis de datos y modelos binomial y normal
### 2M OA07 Área de la superficie y volumen de la esfera
- **Esencial (`>>`):** *(Ninguno directo)*
- **Complementario (`~>`):**
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias
### 2M OA08 Razones trigonométricas (seno, coseno y tangente)
- **Esencial (`>>`):**
  - 2M OA09 Aplicaciones de razones trigonométricas y vectores
- **Complementario (`~>`):**
  - 3M OA01 Números complejos (operatoria y plano complejo)
  - 3M OA04 Relaciones métricas en la circunferencia
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias
### 2M OA09 Aplicaciones de razones trigonométricas y vectores
- **Esencial (`>>`):**
  - 4M OA03 Modelamiento con función potencia y trigonométricas sen(x) y cos(x)
- **Complementario (`~>`):**
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias
### 2M OA10 Variables aleatorias finitas
- **Esencial (`>>`):**
  - 2M OA11 Permutaciones y combinatoria sencilla
  - 2M OA12 Rol de la probabilidad en la sociedad
- **Complementario (`~>`):**
  - 4M OA02 Decisiones en incerteza: análisis de datos y modelos binomial y normal
### 2M OA11 Permutaciones y combinatoria sencilla
- **Esencial (`>>`):**
  - 3M OA02 Decisiones en incerteza: dispersión y prob. condicional
- **Complementario (`~>`):** *(Ninguno directo)*
### 2M OA12 Rol de la probabilidad en la sociedad
- **Esencial (`>>`):**
  - 3M OA02 Decisiones en incerteza: dispersión y prob. condicional
- **Complementario (`~>`):**
  - 4M OA02 Decisiones en incerteza: análisis de datos y modelos binomial y normal
### 3M OA01 Números complejos (operatoria y plano complejo)
- **Esencial (`>>`):** *(Ninguno directo)*
- **Complementario (`~>`):**
  - 4M OA03 Modelamiento con función potencia y trigonométricas sen(x) y cos(x)
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias
### 3M OA03 Modelos de crecimiento: función exponencial y logarítmica
- **Esencial (`>>`):**
  - 4M OA01 Decisiones financieras: porcentajes, tasas de interés e índices
- **Complementario (`~>`):**
  - 4M OA03 Modelamiento con función potencia y trigonométricas sen(x) y cos(x)
  - 4M OA02 Decisiones en incerteza: análisis de datos y modelos binomial y normal
### 3M OA04 Relaciones métricas en la circunferencia
- **Esencial (`>>`):** *(Ninguno directo)*
- **Complementario (`~>`):**
  - 4M OA03 Modelamiento con función potencia y trigonométricas sen(x) y cos(x)
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias
### 3M OA02 Decisiones en incerteza: dispersión y prob. condicional
- **Esencial (`>>`):**
  - 4M OA02 Decisiones en incerteza: análisis de datos y modelos binomial y normal
- **Complementario (`~>`):**
  - 4M OA01 Decisiones financieras: porcentajes, tasas de interés e índices
### 4M OA01 Decisiones financieras: porcentajes, tasas de interés e índices
- **Esencial (`>>`):** *(Sin contenidos posteriores en Plan Común 7°B–4°M)*
- **Complementario (`~>`):**
  - 4M OA02 Decisiones en incerteza: análisis de datos y modelos binomial y normal
### 4M OA03 Modelamiento con función potencia y trigonométricas sen(x) y cos(x)
- **Esencial (`>>`):** *(Sin contenidos posteriores en Plan Común 7°B–4°M)*
- **Complementario (`~>`):**
  - 4M OA04 Geometría con coordenadas: rectas y circunferencias
### 4M OA04 Geometría con coordenadas: rectas y circunferencias
- **Esencial (`>>`):** *(Sin contenidos posteriores en Plan Común 7°B–4°M)*
- **Complementario (`~>`):**
  - 4M OA03 Modelamiento con función potencia y trigonométricas sen(x) y cos(x)
### 4M OA02 Decisiones en incerteza: análisis de datos y modelos binomial y normal
- **Esencial (`>>`):** *(Sin contenidos posteriores en Plan Común 7°B–4°M)*
- **Complementario (`~>`):**
  - 4M OA01 Decisiones financieras: porcentajes, tasas de interés e índices
