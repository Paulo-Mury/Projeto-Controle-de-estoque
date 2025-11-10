import pandas as pd
from datetime import datetime
import pytz

def gerar_dashboard(df_vendas, df_produtos):
    tz = pytz.timezone("America/Sao_Paulo")
    agora = datetime.now(tz)

    if df_vendas.empty:
        return {
            "faturamento_anual": 0,
            "faturamento_mensal": 0,
            "faturamento_por_mes": [],
            "produtos_vendidos": [],
            "produto_mais_vendido": {"nome": None, "quantidade": 0, "valor_total": 0}
        }

    # --- Preparo de dados ---
    df_vendas['data_venda'] = pd.to_datetime(df_vendas['data_venda'], errors='coerce')
    df_vendas = df_vendas.dropna(subset=['data_venda'])
    df_vendas['data_venda'] = df_vendas['data_venda'].dt.tz_localize('UTC').dt.tz_convert(tz)

    # --- Faturamento Anual / Mensal ---
    faturamento_anual = df_vendas['valor_total'].sum()
    vendas_mes_atual = df_vendas[df_vendas['data_venda'].dt.month == agora.month]
    faturamento_mensal = vendas_mes_atual['valor_total'].sum()

    # --- Faturamento por Mês (para gráfico de barras) ---
    df_vendas['mes'] = df_vendas['data_venda'].dt.strftime('%m/%Y')
    faturamento_por_mes = (
        df_vendas.groupby('mes')['valor_total']
        .sum()
        .reset_index()
        .sort_values('mes')
        .to_dict(orient='records')
    )

    # --- Produtos Mais / Menos Vendidos (para gráfico de linhas) ---
    prod_agrupado = (
        df_vendas.groupby('produto_id')
        .agg({'quantidade': 'sum', 'valor_total': 'sum'})
        .reset_index()
    )
    df_merged = pd.merge(prod_agrupado, df_produtos, left_on='produto_id', right_on='id', how='left')
    df_merged = df_merged[['nome', 'quantidade', 'valor_total']].sort_values('valor_total', ascending=False)

    produtos_vendidos = df_merged.to_dict(orient='records')

    # --- Produto mais vendido ---
    if not df_merged.empty:
        top = df_merged.iloc[0]
        produto_mais_vendido = {
            "nome": top['nome'],
            "quantidade": int(top['quantidade']),
            "valor_total": float(top['valor_total'])
        }
    else:
        produto_mais_vendido = {"nome": None, "quantidade": 0, "valor_total": 0}

    # --- Retorno final ---
    return {
        "faturamento_anual": float(faturamento_anual),
        "faturamento_mensal": float(faturamento_mensal),
        "faturamento_por_mes": faturamento_por_mes,
        "produtos_vendidos": produtos_vendidos,
        "produto_mais_vendido": produto_mais_vendido
    }

