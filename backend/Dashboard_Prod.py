import pandas as pd
def gerar_dashboard(df_vendas, df_produtos):
    # Faturamento anual
    faturamento_anual = df_vendas['valor_total'].sum() if not df_vendas.empty else 0

    # Faturamento mensal
    if not df_vendas.empty:
        df_vendas['data_venda'] = pd.to_datetime(df_vendas['data_venda'])
        vendas_mes_atual = df_vendas[df_vendas['data_venda'].dt.month == pd.Timestamp.now().month]
        faturamento_mensal = vendas_mes_atual['valor_total'].sum()
        # Produto mais vendido
        prod_agrupado = df_vendas.groupby('produto_id').agg({'quantidade':'sum','valor_total':'sum'}).reset_index()
        produto_top = prod_agrupado.sort_values('quantidade', ascending=False).iloc[0]
        nome_produto_top = df_produtos.loc[df_produtos['id']==produto_top['produto_id'],'nome'].values[0]
        produto_mais_vendido = {
            'nome': nome_produto_top,
            'quantidade': int(produto_top['quantidade']),
            'valor_total': float(produto_top['valor_total'])
        }
    else:
        faturamento_mensal = 0
        produto_mais_vendido = {'nome': None, 'quantidade': 0, 'valor_total': 0}

    return {
        'faturamento_mensal': float(faturamento_mensal),
        'faturamento_anual': float(faturamento_anual),
        'produto_mais_vendido': produto_mais_vendido
    }
