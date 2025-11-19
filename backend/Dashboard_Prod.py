import pandas as pd
from datetime import datetime
import pytz
import os

def gerar_dashboard(df_vendas, df_produtos):
    tz = pytz.timezone("America/Sao_Paulo")
    agora = datetime.now(tz)

    if df_vendas.empty:
        return {
            "anual": 0,
            "mensal": [],
            "crescimento_anual": [],
            "produtos": []
        }

    # --- Ajuste de datas ---
    df_vendas['data_venda'] = pd.to_datetime(df_vendas['data_venda'], errors='coerce')
    df_vendas = df_vendas.dropna(subset=['data_venda'])
    df_vendas['data_venda'] = df_vendas['data_venda'].dt.tz_localize('UTC').dt.tz_convert(tz)

    # ========================
    # 📌 FATURAMENTO ANUAL TOTAL
    # ========================
    faturamento_anual = df_vendas['valor_total'].sum()

    # ========================
    # 📌 FATURAMENTO POR MÊS
    # ========================
    df_vendas['mes'] = df_vendas['data_venda'].dt.strftime('%b').str.upper()  # JAN, FEB...
    faturamento_por_mes = (
        df_vendas.groupby('mes')['valor_total']
        .sum()
        .reset_index()
        .sort_values('mes')
        .to_dict(orient='records')
    )

    # ========================
    # 📌 CRESCIMENTO ANUAL
    # ========================
    df_vendas['ano'] = df_vendas['data_venda'].dt.year
    crescimento_anual = (
        df_vendas.groupby('ano')['valor_total']
        .sum()
        .reset_index()
        .sort_values("ano")
        .to_dict(orient="records")
    )

    # ========================
    # 📌 PRODUTOS MAIS VENDIDOS
    # ========================
    prod_agrupado = (
        df_vendas.groupby('produto_id')
        .agg({'quantidade': 'sum', 'valor_total': 'sum'})
        .reset_index()
    )
    df_merged = pd.merge(prod_agrupado, df_produtos, left_on='produto_id', right_on='id', how='left')
    produtos = (
        df_merged[['nome', 'quantidade', 'valor_total']]
        .sort_values('valor_total', ascending=False)
        .to_dict(orient='records')
    )

    # ========================
    # 📌 CRESCIMENTO POR PLANILHA (2022, 2023, 2024)
    # ========================
    anos = [2022, 2023, 2024]
    crescimento_planilhas = {}

    for ano in anos:
        path = f"faturamento_{ano}.xlsx"
        try:
            df_fat = pd.read_excel(path)
            df_fat['mes_venda'] = pd.to_datetime(df_fat['mes_venda'], format="%Y-%m", errors="coerce")
            df_fat = df_fat.dropna(subset=['mes_venda'])
            crescimento_planilhas[ano] = {
                "meses": df_fat['mes_venda'].dt.strftime('%b').str.upper().tolist(),  # JAN, FEB...
                "valores": df_fat['valor_total'].tolist()
            }
        except FileNotFoundError:
            crescimento_planilhas[ano] = {"meses": [], "valores": []}
        except Exception as e:
            print(f"Erro ao ler {path}:", e)
            crescimento_planilhas[ano] = {"meses": [], "valores": []}

    # ========================
    # 📌 RETORNO FINAL
    # ========================
    return {
        "anual": float(faturamento_anual),
        "mensal": faturamento_por_mes,
        "crescimento_anual": crescimento_anual,
        "produtos": produtos,
        "crescimento_2022": crescimento_planilhas[2022],
        "crescimento_2023": crescimento_planilhas[2023],
        "crescimento_2024": crescimento_planilhas[2024]
    }

