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
    df_vendas['mes'] = df_vendas['data_venda'].dt.strftime('%m/%Y')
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
    df_vendas['produto_id'] = df_vendas['produto_id'].astype(int)
    df_produtos['id'] = df_produtos['id'].astype(int)

    df_merged = pd.merge(prod_agrupado, df_produtos, left_on='produto_id', right_on='id', how='left')

    # Se algum nome estiver faltando, preenche com "Produto Desconhecido"
    df_merged['nome'] = df_merged['nome'].fillna("Produto Desconhecido")
    produtos = (
        df_merged[['nome', 'quantidade', 'valor_total']]
        .sort_values('valor_total', ascending=False)
        .to_dict(orient='records')
    )

    # ========================
    # 📌 CRESCIMENTO POR PLANILHA (2022, 2023, 2024)
    # ========================
    planilha_path = os.path.join(os.getcwd(), "faturamento.xlsx")
    crescimento_planilhas = {}
    try:
        df_planilha = pd.read_excel(planilha_path)
        df_planilha["mes_venda"] = pd.to_datetime(df_planilha["mes_venda"], format="%Y-%m", errors="coerce")
        df_planilha = df_planilha.dropna(subset=["mes_venda"])
        df_planilha["ano"] = df_planilha["mes_venda"].dt.year

        for ano in [2022, 2023, 2024]:
            df_ano = df_planilha[df_planilha["ano"] == ano]
            crescimento_planilhas[ano] = {
                "meses": df_ano["mes_venda"].dt.strftime("%m/%Y").tolist(),
                "valores": df_ano["valor_total"].tolist()
            }
    except Exception as e:
        print("Erro ao ler planilha:", e)
        crescimento_planilhas = {2022: {"meses": [], "valores": []},
                                2023: {"meses": [], "valores": []},
                                2024: {"meses": [], "valores": []}}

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

