// GENERADO por TRB-MYU-KTR-001/scripts/horas_historicas.py. No editar a mano: se regenera con cada CSV nuevo.
export const HORAS_HISTORICAS = {
  "regla": "hueco entre ciclos <= 2 h cuenta como funcionamiento; uno mayor es interrupcion y no cuenta",
  "campanas": [
    {
      "codigo": "CAMPO-001",
      "firmware": "TerraBit v4.1",
      "csv": "CAMPO-001_TerraBit_Mayo_2026.csv",
      "sha256": "c819824e46ffb6bf27ca2b8fc035b36cbd7899fb1b5879b06817327a52fdbd01",
      "filas": 608,
      "muestras_validas": 608,
      "desde": "2026-05-09T14:08:39-05:00",
      "hasta": "2026-05-11T16:38:55-05:00",
      "horas": 50.5,
      "interrupciones": 0,
      "corrida_mas_larga_h": 50.5,
      "en_curso": false
    },
    {
      "codigo": "CAMPO-002",
      "firmware": "TerraBit v4.2",
      "csv": "CAMPO-002_TerraBit_Julio_2026.csv",
      "sha256": "963e549855da999f7f1567e82697fae749e23e140834b1f721e5e4d27b41dc9e",
      "filas": 834,
      "muestras_validas": 834,
      "desde": "2026-07-20T02:48:38-05:00",
      "hasta": "2026-07-28T18:28:14-05:00",
      "horas": 207.66,
      "interrupciones": 0,
      "corrida_mas_larga_h": 207.66,
      "en_curso": false
    },
    {
      "codigo": "CAMPO-003",
      "firmware": "TerraBit v4.4",
      "csv": "CAMPO-003_TerraBit_Octubre_2026.csv",
      "sha256": "a80adaecf3befd6470fc16cee778137b3cf22457650732c042c6b1b9d3b82e6a",
      "filas": 687,
      "muestras_validas": 687,
      "desde": "2026-10-18T08:14:50-05:00",
      "hasta": "2026-10-25T17:16:35-05:00",
      "horas": 172.0,
      "interrupciones": 1,
      "corrida_mas_larga_h": 89.13,
      "en_curso": false
    },
    {
      "codigo": "CAMPO-004",
      "firmware": "TRB-MYU-KTR-001 v4.5",
      "csv": "CAMPO-004_TerraBit_INTI_Nov2026.csv",
      "sha256": "c70afe6ffa565eba4e367ce27860f752602c3d70f9e391b7541f897c633e2871",
      "filas": 1146,
      "muestras_validas": 1144,
      "desde": "2026-11-11T22:14:27-05:00",
      "hasta": "2026-11-15T23:22:35-05:00",
      "horas": 97.14,
      "interrupciones": 0,
      "corrida_mas_larga_h": 97.14,
      "en_curso": false
    },
    {
      "codigo": "CAMPO-005",
      "firmware": "TRB-MYU-KTR-001 · 5.4.3 → 5.5.0 → 5.6.0-rc.1",
      "csv": "TRB-MYU-KTR-001_historial_2026-12-19_S1.csv",
      "sha256": "eece21447eb04a60c30fbcddd6768f21a40f2b9f6068c99be2929ee213f280dc",
      "filas": 2348,
      "muestras_validas": 2348,
      "desde": "2026-12-10T19:07:36-05:00",
      "hasta": "2026-12-19T08:14:33-05:00",
      "horas": 198.56,
      "interrupciones": 2,
      "corrida_mas_larga_h": 181.58,
      "en_curso": true
    }
  ],
  "historico_total_h": 725.86,
  "historico_total_campanas": 5,
  "corrida_mas_larga_auditada": {
    "campana": "CAMPO-002",
    "horas": 207.66
  },
  "corrida_en_curso": {
    "campana": "CAMPO-005",
    "horas_al_ultimo_csv": 181.58,
    "hasta": "2026-12-19T08:14:33-05:00",
    "horas_previas_a_la_corrida": 16.98,
    "supera_el_record_tras_h": 26.08
  },
  "despliegue_mas_largo_auditado": {
    "campana": "CAMPO-002",
    "horas": 207.66
  },
  "despliegue_en_curso": {
    "campana": "CAMPO-005",
    "horas_al_ultimo_csv": 198.56,
    "desde": "2026-12-10T19:07:36-05:00",
    "hasta": "2026-12-19T08:14:33-05:00",
    "interrupciones": 2,
    "supera_el_record_tras_h": 9.1
  },
  "siguiente_campana": "CAMPO-006"
} as const;
