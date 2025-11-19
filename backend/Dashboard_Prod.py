import pandas as pd
from datetime import datetime
import pytz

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
    # 📌 FATURAMENTO POR MÊS (GRÁFICO DE BARRAS)
    # ========================
    df_vendas['mes'] = df_vendas['data_venda'].dt.strftime('%m/%Y')
    faturamento_por_mes = (
        df_vendas.groupby('mes')['valor_total']
        .sum()
        .reset_index()
        .sort_values('mes')
        .rename(columns={"valor_total": "valor_total"})
        .to_dict(orient='records')
    )

    # ========================
    # 📌 CRESCIMENTO ANUAL (NOVO)
    # ========================
    df_vendas['ano'] = df_vendas['data_venda'].dt.year
    crescimento_anual = (
        df_vendas.groupby('ano')['valor_total']
        .sum()
        .reset_index()
        .rename(columns={"valor_total": "valor"})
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

    df_merged = pd.merge(
        prod_agrupado,
        df_produtos,
        left_on='produto_id',
        right_on='id',
        how='left'
    )

    produtos = (
        df_merged[['nome', 'quantidade', 'valor_total']]
        .sort_values('valor_total', ascending=False)
        .to_dict(orient='records')
    )

    # ========================
    # 📌 RETORNO FINAL PARA O FRONT
    # ========================
    return {
        "anual": float(faturamento_anual),
        "mensal": faturamento_por_mes,
        "crescimento_anual": crescimento_anual,
        "produtos": produtos
    }

