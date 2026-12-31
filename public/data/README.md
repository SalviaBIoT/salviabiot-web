# SalviaBIoT — Datasets Abiertos de Campo (`CAMPO-001` a `CAMPO-005`)

- **Licencia:** Creative Commons Atribución 4.0 Internacional (**CC BY 4.0**)
- **Cita sugerida:** `SalviaBIoT (2026). Series de telemetría ambiental TerraBit CAMPO-001..005. https://salviabiot.com/evidencia (CC BY 4.0).`
- **Territorio:** Pereira / Eje Cafetero, Risaralda, Colombia (~1.395 m s. n. m.)
- **Zona horaria:** Todos los timestamps están estandarizados a **ISO 8601** con desplazamiento `UTC-5` (`-05:00`).

---

## 1. Catálogo de Despliegues

| Código Público | Archivo CSV | Ventana | Hardware / Firmware | Filas Crudas | Muestras Válidas | Horas Netas |
| :--- | :--- | :--- | :--- | ---: | ---: | ---: |
| `CAMPO-001` | `CAMPO-001_TerraBit_Mayo_2026.csv` | 09–11 may 2026 | TerraBit v4.1 | 608 | 608 | 50,50 h |
| `CAMPO-002` | `CAMPO-002_TerraBit_Julio_2026.csv` | 20–28 jul 2026 | TerraBit v4.2 | 834 | 834 | 207,66 h |
| `CAMPO-003` | `CAMPO-003_TerraBit_Octubre_2026.csv` | 18–25 oct 2026 | TerraBit v4.4 | 687 | 687 | 172,00 h |
| `CAMPO-004` | `CAMPO-004_TerraBit_INTI_Nov2026.csv` | 11–15 nov 2026 | TRB-MYU-KTR-001 v4.5 | 1.146 | 1.144 | 97,14 h |
| `CAMPO-005` | `CAMPO-005_TerraBit_INTI_Patio_Dic2026.csv` | 10–19 dic 2026 (en curso) | TRB-MYU-KTR-001 · 5.4.3 → 5.6.0 | 2.348 | 2.348 | 198,56 h |
| **Total** | **5 despliegues** | **May–Dic 2026** | **TerraBit v4.1 → 5.6.0** | **5.623** | **5.621** | **725,86 h** |

---

## 2. Criterio de Conteo y Alcance Científico (`CAMPO-004` y Total Histórico `22.933`)

- **Criterio de conteo público (`3.273` muestras):** Los 4 CSV suman **3.275 filas crudas** (`1.146` en `CAMPO-004`, ventana de `97,54 h`). Se excluyen **2 registros iniciales de arranque en frío** en banco (`2026-11-11T21:50:24-05:00` y `21:55:30-05:00`), quedando **3.273 muestras válidas** (`1.144` en `CAMPO-004`; `97,14 h` netas; `1.144 / 1.148` ciclos esperados = `99,65 %`, publicado como `99,6 %` (truncado a la baja a propósito); `duty cycle 2,02 %`).
- **Trazabilidad del total acumulado (`22.933` registros en `/evidencia`):** El histórico completo de la estación TerraBit suma **`22.933` lecturas**, compuestas por **`17.435` filas** de sesión larga de calibración y ajustes cada `5 s` (`terrabit_sesion_larga.csv`, archivado en `SalviaBIoT_Core/03_Validacion_Campo_y_Benchmarks/raw/`) + **`5.498` muestras curadas** de banco y campo (de las cuales **`3.273`** integran los 4 CSV públicos `CAMPO-001..004`).
- **Saturación en suelo (`CAMPO-004`):** `HumedadA` marcó `100 %` en `500/1.146` filas (`43,6 %`) y `HumedadB` en `377/1.146` filas (`32,9 %`). Por ello, `CAMPO-004` valida **estabilidad de firmware, energía 5 V y bus I²C/1-Wire**, no humedad volumétrica calibrada (meta de `v4.6` / `CAMPO-005`).
- **Centinela de voltaje:** En `CAMPO-002..004` (operación continua a 5 V), `Voltaje = -1.00` (o `-1.0`) indica canal de batería no medido por diseño.

---

## 3. Diccionario de Columnas

### Esquema `CAMPO-001` (Mayo 2026 · 7 columnas)
| Columna | Unidad | Descripción |
| :--- | :--- | :--- |
| `Fecha_Hora` | ISO 8601 (`-05:00`) | Marca temporal del muestreo |
| `Suelo_A(%)` | `%` | Humedad relativa de suelo superficial (índice capacitivo) |
| `Suelo_B(%)` | `%` | Humedad relativa de suelo profundo (índice capacitivo) |
| `TempAire(C)` | `°C` | Temperatura del aire |
| `HumAire(%)` | `%` | Humedad relativa del aire |
| `Presion(hPa)` | `hPa` | Presión barométrica |
| `TempRaiz(C)` | `°C` | Temperatura radicular |

### Esquema `CAMPO-002`, `CAMPO-003` y `CAMPO-004` (Jul–Nov 2026 · 10 columnas)
| Columna | Unidad | Descripción |
| :--- | :--- | :--- |
| `Uptime` | ISO 8601 (`-05:00`) | Timestamp RTC DS3231 sincronizado (UTC-5) |
| `HumedadA` | `%` | Humedad relativa suelo superficial (capacitiva GPIO 34 + filtro EMA `alpha=0.2`) |
| `HumedadB` | `%` | Humedad relativa suelo profundo (capacitiva GPIO 35 + filtro EMA `alpha=0.2`) |
| `Temp` | `°C` | Temperatura del aire (AHT20; en v4.5 incluye `OFFSET_TEMP_CARCASA = 3.0 °C`) |
| `HumAire` | `%` | Humedad relativa del aire (AHT20) |
| `Presion` | `hPa` | Presión barométrica (BMP280) |
| `TempRaiz` | `°C` | Temperatura radicular (DS18B20 1-Wire GPIO 4) |
| `Voltaje` | `V` | Tensión de batería (`-1.00` / `-1.0` = canal no medido por alimentación continua 5 V) |
| `VPD` | `kPa` | Déficit de Presión de Vapor calculado en borde (ecuación de Tetens) |
| `SessionID` | entero | Identificador de sesión en MicroSD |

---

## 4. Historial de Versiones de Datos
- **2026-12-05:** Renombrado unificado de archivos a `CAMPO-001..004`, estandarización de timestamps a ISO 8601 (`-05:00`) y actualización de `SHA256SUMS.txt` y `campo.json`.
- **2026-11-15:** Publicación inicial de `CAMPO-004` (`CAMPO-001_TerraBit_INTI_Nov2026.csv`) e históricos `CAMPO-000A/B/C`.

---

## 3. Regla única de horas, histórico total y corrida más larga

- **Regla (la misma de la estación, su auditor y la Platform):** un hueco entre ciclos consecutivos de **2 h o menos cuenta como funcionamiento**; uno mayor es una interrupción y no cuenta. Las tablas anteriores se recalcularon con esta regla desde los CSV: `CAMPO-003` pasa de `177,03 h` (ventana completa, con una pausa de 5,03 h) a `172,00 h` netas; el total de las cuatro campañas anteriores es `527,30 h`, no `532,33 h`.
- **Histórico total de funcionamiento:** `725,86 h` en 5 campañas (`horas-historicas.json`, generado por `scripts/horas_historicas.py` del repositorio de la estación; cada CSV con su SHA-256).
- **Corrida continua más larga auditada:** `207,66 h` (`CAMPO-002`). `CAMPO-005` sigue en curso: su corrida continua llevaba `181,58 h` al último CSV (19 dic 2026 08:14) y supera ese récord 26,08 h después de ese dato.
- `CAMPO-005` se publica tal como la estación la guardó: la columna de fecha usa `AAAA/MM/DD HH:MM:SS` en hora local (UTC-5) y no ISO 8601; `Voltaje = -1.00` indica canal de batería no medido.
