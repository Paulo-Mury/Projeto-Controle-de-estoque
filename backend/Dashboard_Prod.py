import pandas as pd

def gerar_dashboard(df_vendas, df_produtos):
    if df_vendas.empty:
        return {
            'faturamento_mensal': 0,
            'faturamento_anual': 0,
            'produto_mais_vendido': {'nome': None, 'quantidade': 0, 'valor_total': 0}
        }

    # Corrige tipos
    df_vendas['valor_total'] = pd.to_numeric(df_vendas['valor_total'], errors='coerce').fillna(0)
    df_vendas['quantidade'] = pd.to_numeric(df_vendas['quantidade'], errors='coerce').fillna(0)
    
    # Faturamento anual
    faturamento_anual = df_vendas['valor_total'].sum()

    # Faturamento mensal
    if 'data_venda' in df_vendas.columns:
        df_vendas['data_venda'] = pd.to_datetime(df_vendas['data_venda'], errors='coerce')
        mes_atual = pd.Timestamp.now().month
        vendas_mes_atual = df_vendas[df_vendas['data_venda'].dt.month == mes_atual]
        faturamento_mensal = vendas_mes_atual['valor_total'].sum()
    else:
        faturamento_mensal = faturamento_anual  # fallback

    # Produto mais vendido
    if 'produto_id' in df_vendas.columns:
        prod_agrupado = df_vendas.groupby('produto_id').agg({'quantidade':'sum','valor_total':'sum'}).reset_index()
        if not prod_agrupado.empty:
            produto_top = prod_agrupado.sort_values('quantidade', ascending=False).iloc[0]
            nome_produto_top = df_produtos.loc[df_produtos['id']==produto_top['produto_id'],'nome'].values[0]
            produto_mais_vendido = {
                'nome': nome_produto_top,
                'quantidade': int(produto_top['quantidade']),
                'valor_total': float(produto_top['valor_total'])
            }
        else:
            produto_mais_vendido = {'nome': None, 'quantidade': 0, 'valor_total': 0}
    else:
        produto_mais_vendido = {'nome': None, 'quantidade': 0, 'valor_total': 0}

    return {
        'faturamento_mensal': float(faturamento_mensal),
        'faturamento_anual': float(faturamento_anual),
        'produto_mais_vendido': produto_mais_vendido
    }
