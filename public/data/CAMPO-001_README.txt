SALVIABIOT — DATASET ABIERTO CAMPO-004 (archivo histórico CAMPO-001 · CC BY 4.0)
====================================================================================
Archivo:     CAMPO-001_TerraBit_INTI_Nov2026.csv
Licencia:    Creative Commons Atribución 4.0 Internacional (CC BY 4.0)
             Atribución requerida: "SalviaBIoT (salviabiot.com) — CAMPO-004"
Nodo:        TerraBit INTI v4.5 (ESP32 DevKit v1)
Ubicación:   Pereira, Risaralda, Colombia (~1.395 m s. n. m.)
Ventana:     2026-11-11 21:50:24 a 2026-11-15 23:22:35 (97,54 h ventana total · 1.146 filas CSV)
             - Filas 1–2: arranque en frío / pre-despliegue en banco (21:50 y 21:55, excluidas)
             - Filas 3–1146: 1.144 muestras continuas en campo (97,14 h netas)
Alimentación: 5 V continuos (centinela Voltaje = -1.00 sin medición de batería en banco 5 V)
Cadencia:    300 s de reposo profundo + ~6,18 s activo = ciclo real ~306,18 s
             (duty cycle 2,02 %; 1.144 / 1.147 ciclos esperados ≈ 99,6 % disponibilidad)

ALCANCE DE VALIDACIÓN Y SATURACIÓN DE SUELO
-------------------------------------------
- En esta corrida, HumedadA presentó 500/1.146 filas (43,6 %) en 100 % y HumedadB 377/1.146 (32,9 %) en 100 % (saturación/clipping del índice relativo 0–100 %).
- Por ello, CAMPO-004 valida estabilidad de firmware, energía 5 V y bus I2C/1-Wire, pero NO humedad volumétrica calibrada (objetivo de v4.6 / CAMPO-005).

COLUMNAS
--------
Uptime     Timestamp RTC DS3231 sincronizado por NTP (UTC-5)
HumedadA   Humedad relativa suelo superficial (%) — sonda capacitiva GPIO 34 + EMA (alpha=0.2)
HumedadB   Humedad relativa suelo profundo (%) — sonda capacitiva GPIO 35 + EMA (alpha=0.2)
Temp       Temperatura del aire (°C) — AHT20 con OFFSET_TEMP_CARCASA = 3.0 °C
HumAire    Humedad relativa del aire (%) — AHT20 con compensación +4.5 %
Presion    Presión barométrica (hPa) — BMP280 (exactitud relativa ~0,12 hPa)
TempRaiz   Temperatura radicular (°C) — DS18B20 1-Wire GPIO 4
Voltaje    Reservado (-1.00 en operación 5 V)
VPD        Déficit de Presión de Vapor (kPa) — ecuación de Tetens calculada en borde
SessionID  Identificador de sesión en MicroSD (1)

TRANSPARENCIA FORENSE (HALLAZGOS REALES CORREGIDOS EN v4.6)
------------------------------------------------------------
1. HumedadA presentó 23 conmutaciones bimodales (~76 % <-> 100 %) por humedad/condensación
   en el conector JST/cabezal sin encapsulado epóxico.
2. Entre 10:33 y 10:37 AM ocurrió un pico térmico diario por radiación solar directa sobre
   la carcasa (motivó el escudo Stevenson en v4.6).
3. El offset estático de 3.0 °C (pensado para operación sin Deep Sleep) introdujo un sesgo
   nocturno de ~-2,5 °C en aire y +4,5 % en HR.
4. HumedadB permaneció entre 94,2 % y 100 % tras la infiltración del 14/11 11:50.
